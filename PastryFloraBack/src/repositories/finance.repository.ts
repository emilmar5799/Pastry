import { db } from '../config/database'
import { SupplyPurchaseDetail, FinancialTransactionDetail, MonthlyBudget } from '../models/finance.model'

export const getSupplyPurchases = async (filters?: { date_from?: string; date_to?: string; supplier?: string }) => {
  let query = `SELECT sp.*, CONCAT(u.first_name, ' ', u.last_name) as registered_by_name FROM supply_purchases sp JOIN users u ON sp.registered_by = u.id WHERE 1=1`
  const params: any[] = []
  if (filters?.date_from) { query += ` AND sp.purchase_date >= ?`; params.push(filters.date_from) }
  if (filters?.date_to) { query += ` AND sp.purchase_date <= ?`; params.push(filters.date_to) }
  if (filters?.supplier) { query += ` AND sp.supplier_name LIKE ?`; params.push(`%${filters.supplier}%`) }
  query += ` ORDER BY sp.purchase_date DESC`
  const [rows] = await db.query(query, params)
  return rows as SupplyPurchaseDetail[]
}

export const getSupplyPurchaseById = async (id: number) => {
  const [rows] = await db.query(`SELECT sp.*, CONCAT(u.first_name, ' ', u.last_name) as registered_by_name FROM supply_purchases sp JOIN users u ON sp.registered_by = u.id WHERE sp.id = ?`, [id])
  const purchase = (rows as SupplyPurchaseDetail[])[0] || null
  if (purchase) {
    const [items] = await db.query(`SELECT spi.*, s.name as supply_name, s.unit FROM supply_purchase_items spi JOIN supplies s ON spi.supply_id = s.id WHERE spi.purchase_id = ?`, [id])
    purchase.items = items as any[]
  }
  return purchase
}

export const createSupplyPurchase = async (data: { supplier_name: string; purchase_date: string; total_amount: number; payment_method?: string; notes?: string; registered_by: number; items: { supply_id: number; quantity: number; unit_price: number; subtotal: number }[] }) => {
  const conn = await db.getConnection()
  try {
    await conn.beginTransaction()
    const [result]: any = await conn.query(`INSERT INTO supply_purchases (supplier_name, purchase_date, total_amount, payment_method, notes, registered_by) VALUES (?, ?, ?, ?, ?, ?)`, [data.supplier_name, data.purchase_date, data.total_amount, data.payment_method || 'CASH', data.notes || null, data.registered_by])
    const purchaseId = result.insertId
    for (const item of data.items) {
      await conn.query(`INSERT INTO supply_purchase_items (purchase_id, supply_id, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?)`, [purchaseId, item.supply_id, item.quantity, item.unit_price, item.subtotal])
      await conn.query(`UPDATE supplies SET available_amount = available_amount + ? WHERE id = ?`, [item.quantity, item.supply_id])
    }
    await conn.query(`INSERT INTO financial_transactions (type, category, description, amount, transaction_date, reference_type, reference_id, registered_by) VALUES ('EXPENSE', 'INSUMOS', ?, ?, ?, 'PURCHASE', ?, ?)`, [`Compra a ${data.supplier_name}`, data.total_amount, data.purchase_date, purchaseId, data.registered_by])
    await conn.commit()
    return { insertId: purchaseId }
  } catch (err) { await conn.rollback(); throw err } finally { conn.release() }
}

export const getTransactions = async (filters?: { type?: string; category?: string; date_from?: string; date_to?: string }) => {
  let query = `SELECT ft.*, CONCAT(u.first_name, ' ', u.last_name) as registered_by_name FROM financial_transactions ft LEFT JOIN users u ON ft.registered_by = u.id WHERE 1=1`
  const params: any[] = []
  if (filters?.type) { query += ` AND ft.type = ?`; params.push(filters.type) }
  if (filters?.category) { query += ` AND ft.category = ?`; params.push(filters.category) }
  if (filters?.date_from) { query += ` AND ft.transaction_date >= ?`; params.push(filters.date_from) }
  if (filters?.date_to) { query += ` AND ft.transaction_date <= ?`; params.push(filters.date_to) }
  query += ` ORDER BY ft.transaction_date DESC, ft.created_at DESC`
  const [rows] = await db.query(query, params)
  return rows as FinancialTransactionDetail[]
}

export const createTransaction = async (data: { type: string; category: string; description: string; amount: number; transaction_date: string; reference_type?: string; reference_id?: number; registered_by: number }) => {
  const [result] = await db.query(`INSERT INTO financial_transactions (type, category, description, amount, transaction_date, reference_type, reference_id, registered_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [data.type, data.category, data.description, data.amount, data.transaction_date, data.reference_type || null, data.reference_id || null, data.registered_by])
  return result
}

export const getFinancialSummary = async (date_from?: string, date_to?: string) => {
  const params: any[] = []; let df = ''
  if (date_from) { df += ` AND transaction_date >= ?`; params.push(date_from) }
  if (date_to) { df += ` AND transaction_date <= ?`; params.push(date_to) }
  const [incR] = await db.query(`SELECT COALESCE(SUM(amount),0) as total FROM financial_transactions WHERE type='INCOME'${df}`, params)
  const [expR] = await db.query(`SELECT COALESCE(SUM(amount),0) as total FROM financial_transactions WHERE type='EXPENSE'${df}`, params)
  const [incC] = await db.query(`SELECT category, COALESCE(SUM(amount),0) as amount FROM financial_transactions WHERE type='INCOME'${df} GROUP BY category`, params)
  const [expC] = await db.query(`SELECT category, COALESCE(SUM(amount),0) as amount FROM financial_transactions WHERE type='EXPENSE'${df} GROUP BY category`, params)
  const ti = (incR as any[])[0]?.total || 0; const te = (expR as any[])[0]?.total || 0
  return { total_income: ti, total_expenses: te, net_profit: ti - te, income_by_category: incC as any[], expense_by_category: expC as any[] }
}

export const getProfitLoss = async (year: number, month: number) => {
  const sd = `${year}-${String(month).padStart(2,'0')}-01`
  const [inc] = await db.query(`SELECT category, COALESCE(SUM(amount),0) as amount FROM financial_transactions WHERE type='INCOME' AND DATE_FORMAT(transaction_date,'%Y-%m')=DATE_FORMAT(?,'%Y-%m') GROUP BY category`, [sd])
  const [exp] = await db.query(`SELECT category, COALESCE(SUM(amount),0) as amount FROM financial_transactions WHERE type='EXPENSE' AND DATE_FORMAT(transaction_date,'%Y-%m')=DATE_FORMAT(?,'%Y-%m') GROUP BY category`, [sd])
  const ti = (inc as any[]).reduce((s:number,r:any)=>s+Number(r.amount),0); const te = (exp as any[]).reduce((s:number,r:any)=>s+Number(r.amount),0)
  return { period: `${year}-${String(month).padStart(2,'0')}`, income: inc, expenses: exp, total_income: ti, total_expenses: te, gross_profit: ti-te, net_profit: ti-te }
}

export const getBudgets = async (year?: number, month?: number) => {
  let q = `SELECT * FROM monthly_budgets WHERE 1=1`; const p: any[] = []
  if (year) { q += ` AND year = ?`; p.push(year) }
  if (month) { q += ` AND month = ?`; p.push(month) }
  q += ` ORDER BY year DESC, month DESC, category`
  const [rows] = await db.query(q, p); return rows as MonthlyBudget[]
}

export const upsertBudget = async (data: { year: number; month: number; category: string; budgeted_amount: number; actual_amount?: number }) => {
  const [result] = await db.query(`INSERT INTO monthly_budgets (year,month,category,budgeted_amount,actual_amount) VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE budgeted_amount=VALUES(budgeted_amount), actual_amount=COALESCE(VALUES(actual_amount),actual_amount)`, [data.year, data.month, data.category, data.budgeted_amount, data.actual_amount||0])
  return result
}

export const getCashFlow = async (months: number = 6) => {
  const [rows] = await db.query(`SELECT DATE_FORMAT(transaction_date,'%Y-%m') as month, SUM(CASE WHEN type='INCOME' THEN amount ELSE 0 END) as income, SUM(CASE WHEN type='EXPENSE' THEN amount ELSE 0 END) as expenses, SUM(CASE WHEN type='INCOME' THEN amount ELSE -amount END) as net FROM financial_transactions WHERE transaction_date>=DATE_SUB(CURDATE(), INTERVAL ? MONTH) GROUP BY DATE_FORMAT(transaction_date,'%Y-%m') ORDER BY month ASC`, [months])
  return rows
}

export const getPayrollCosts = async (year?: number, month?: number) => {
  let q = `SELECT DATE_FORMAT(pay_period_start,'%Y-%m') as period, SUM(net_salary) as total_cost, COUNT(*) as payroll_count, SUM(CASE WHEN status='PAID' THEN net_salary ELSE 0 END) as paid_amount, SUM(CASE WHEN status='PENDING' THEN net_salary ELSE 0 END) as pending_amount FROM payroll WHERE 1=1`
  const p: any[] = []
  if (year && month) { q += ` AND YEAR(pay_period_start)=? AND MONTH(pay_period_start)=?`; p.push(year,month) }
  q += ` GROUP BY DATE_FORMAT(pay_period_start,'%Y-%m') ORDER BY period DESC`
  const [rows] = await db.query(q, p); return rows
}
