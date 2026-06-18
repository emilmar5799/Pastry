import { db } from '../config/database'

export const getDashboardData = async () => {
  // KPIs
  const [incomeMonth] = await db.query(`SELECT COALESCE(SUM(amount),0) as v FROM financial_transactions WHERE type='INCOME' AND MONTH(transaction_date)=MONTH(CURDATE()) AND YEAR(transaction_date)=YEAR(CURDATE())`)
  const [expenseMonth] = await db.query(`SELECT COALESCE(SUM(amount),0) as v FROM financial_transactions WHERE type='EXPENSE' AND MONTH(transaction_date)=MONTH(CURDATE()) AND YEAR(transaction_date)=YEAR(CURDATE())`)
  const [incomePrev] = await db.query(`SELECT COALESCE(SUM(amount),0) as v FROM financial_transactions WHERE type='INCOME' AND MONTH(transaction_date)=MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)) AND YEAR(transaction_date)=YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))`)
  const [expensePrev] = await db.query(`SELECT COALESCE(SUM(amount),0) as v FROM financial_transactions WHERE type='EXPENSE' AND MONTH(transaction_date)=MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)) AND YEAR(transaction_date)=YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))`)

  const curInc = Number((incomeMonth as any[])[0]?.v || 0)
  const curExp = Number((expenseMonth as any[])[0]?.v || 0)
  const prevInc = Number((incomePrev as any[])[0]?.v || 0)
  const prevExp = Number((expensePrev as any[])[0]?.v || 0)

  // Payroll
  const [payrollData] = await db.query(`SELECT COALESCE(SUM(net_salary),0) as total_cost, COUNT(*) as total, SUM(CASE WHEN status='PENDING' THEN 1 ELSE 0 END) as pending, SUM(CASE WHEN status='PAID' THEN 1 ELSE 0 END) as paid FROM payroll WHERE MONTH(pay_period_start)=MONTH(CURDATE()) AND YEAR(pay_period_start)=YEAR(CURDATE())`)
  const [totalEmps] = await db.query(`SELECT COUNT(*) as c FROM users WHERE active=1 AND salary IS NOT NULL`)

  // Supply costs
  const [supCur] = await db.query(`SELECT COALESCE(SUM(total_amount),0) as v FROM supply_purchases WHERE MONTH(purchase_date)=MONTH(CURDATE()) AND YEAR(purchase_date)=YEAR(CURDATE())`)
  const [supPrev] = await db.query(`SELECT COALESCE(SUM(total_amount),0) as v FROM supply_purchases WHERE MONTH(purchase_date)=MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)) AND YEAR(purchase_date)=YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))`)

  // Production
  const [prodCur] = await db.query(`SELECT COALESCE(SUM(quantity),0) as v FROM oven_batches WHERE status='COMPLETED' AND MONTH(batch_date)=MONTH(CURDATE()) AND YEAR(batch_date)=YEAR(CURDATE())`)
  const [distCur] = await db.query(`SELECT COALESCE(SUM(di.quantity),0) as v FROM distribution_order_items di JOIN distribution_orders d ON di.distribution_order_id=d.id WHERE d.status='DELIVERED' AND MONTH(d.distribution_date)=MONTH(CURDATE()) AND YEAR(d.distribution_date)=YEAR(CURDATE())`)

  // Branch comparison
  const [branchComp] = await db.query(`SELECT b.name as branch_name, COALESCE(SUM(s.total),0) as sales, (SELECT COALESCE(SUM(bi.quantity),0) FROM branch_inventory bi WHERE bi.branch_id=b.id) as inventory, (SELECT COALESCE(SUM(di2.quantity),0) FROM distribution_order_items di2 JOIN distribution_orders d2 ON di2.distribution_order_id=d2.id WHERE d2.branch_id=b.id AND d2.status='DELIVERED') as distributions FROM branches b LEFT JOIN sales s ON s.branch_id=b.id GROUP BY b.id, b.name`)

  // Monthly trends (6 months)
  const [trends] = await db.query(`SELECT DATE_FORMAT(transaction_date,'%Y-%m') as month, SUM(CASE WHEN type='INCOME' THEN amount ELSE 0 END) as income, SUM(CASE WHEN type='EXPENSE' THEN amount ELSE 0 END) as expenses, SUM(CASE WHEN type='INCOME' THEN amount ELSE -amount END) as profit FROM financial_transactions WHERE transaction_date>=DATE_SUB(CURDATE(), INTERVAL 6 MONTH) GROUP BY DATE_FORMAT(transaction_date,'%Y-%m') ORDER BY month`)

  // Alerts
  const alerts: any[] = []
  const [lowSupplies] = await db.query(`SELECT name, available_amount, unit FROM supplies WHERE available_amount < 20`)
  for (const s of lowSupplies as any[]) { alerts.push({ type: 'warning', message: `${s.name}: solo ${s.available_amount} ${s.unit} disponibles`, category: 'INSUMOS' }) }
  const [pendingPay] = await db.query(`SELECT COUNT(*) as c FROM payroll WHERE status='PENDING'`)
  if ((pendingPay as any[])[0]?.c > 0) alerts.push({ type: 'danger', message: `${(pendingPay as any[])[0].c} nóminas pendientes de pago`, category: 'NÓMINAS' })

  const [overBudget] = await db.query(`SELECT category, budgeted_amount, actual_amount FROM monthly_budgets WHERE year=YEAR(CURDATE()) AND month=MONTH(CURDATE()) AND actual_amount > budgeted_amount`)
  for (const b of overBudget as any[]) { alerts.push({ type: 'danger', message: `Presupuesto de ${b.category} excedido: Bs ${b.actual_amount} / Bs ${b.budgeted_amount}`, category: 'PRESUPUESTO' }) }

  // Supply usage
  const [supUsage] = await db.query(`SELECT s.name as supply_name, s.unit, SUM(ps.quantity_used) as quantity_used, ROUND(SUM(ps.quantity_used)/GREATEST(COUNT(DISTINCT DATE_FORMAT(ob.batch_date,'%Y-%m')),1),2) as avg_monthly FROM production_supplies ps JOIN supplies s ON ps.supply_id=s.id JOIN oven_batches ob ON ps.oven_batch_id=ob.id WHERE ob.batch_date>=DATE_SUB(CURDATE(), INTERVAL 3 MONTH) GROUP BY s.id, s.name, s.unit ORDER BY quantity_used DESC`)

  const scv = Number((supCur as any[])[0]?.v || 0)
  const spv = Number((supPrev as any[])[0]?.v || 0)
  const pv = Number((prodCur as any[])[0]?.v || 0)
  const dv = Number((distCur as any[])[0]?.v || 0)

  return {
    kpis: [
      { label: 'Ingresos del Mes', value: curInc, change: prevInc > 0 ? ((curInc - prevInc) / prevInc * 100) : 0, trend: curInc >= prevInc ? 'up' : 'down' },
      { label: 'Gastos del Mes', value: curExp, change: prevExp > 0 ? ((curExp - prevExp) / prevExp * 100) : 0, trend: curExp <= prevExp ? 'up' : 'down' },
      { label: 'Utilidad Neta', value: curInc - curExp, trend: (curInc - curExp) >= (prevInc - prevExp) ? 'up' : 'down' },
      { label: 'Margen de Ganancia', value: curInc > 0 ? ((curInc - curExp) / curInc * 100) : 0, trend: 'stable' }
    ],
    payroll_summary: { total_monthly_cost: Number((payrollData as any[])[0]?.total_cost||0), total_employees: Number((totalEmps as any[])[0]?.c||0), pending_payrolls: Number((payrollData as any[])[0]?.pending||0), paid_payrolls: Number((payrollData as any[])[0]?.paid||0) },
    supply_costs: { current_month: scv, previous_month: spv, change_percentage: spv > 0 ? ((scv - spv) / spv * 100) : 0 },
    production_summary: { total_produced: pv, total_distributed: dv, efficiency: pv > 0 ? (dv / pv * 100) : 0 },
    branch_comparison: branchComp,
    monthly_trends: trends,
    alerts,
    supply_usage: supUsage
  }
}
