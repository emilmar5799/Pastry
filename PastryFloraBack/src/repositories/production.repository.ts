import { db } from '../config/database'
import { OvenBatchDetail, DistributionOrderDetail, BranchInventory } from '../models/production.model'

export const getOvenBatches = async (filters?: { status?: string; date_from?: string; date_to?: string }) => {
  let query = `
    SELECT ob.*, p.name as product_name, p.category,
           CONCAT(u.first_name, ' ', u.last_name) as employee_name
    FROM oven_batches ob
    JOIN products p ON ob.product_id = p.id
    JOIN users u ON ob.employee_id = u.id
    WHERE 1=1
  `
  const params: any[] = []
  if (filters?.status) { query += ` AND ob.status = ?`; params.push(filters.status) }
  if (filters?.date_from) { query += ` AND ob.batch_date >= ?`; params.push(filters.date_from) }
  if (filters?.date_to) { query += ` AND ob.batch_date <= ?`; params.push(filters.date_to) }
  query += ` ORDER BY ob.batch_date DESC, ob.created_at DESC`
  const [rows] = await db.query(query, params)
  return rows as OvenBatchDetail[]
}

export const getOvenBatchById = async (id: number) => {
  const query = `
    SELECT ob.*, p.name as product_name, p.category,
           CONCAT(u.first_name, ' ', u.last_name) as employee_name
    FROM oven_batches ob
    JOIN products p ON ob.product_id = p.id
    JOIN users u ON ob.employee_id = u.id
    WHERE ob.id = ?
  `
  const [rows] = await db.query(query, [id])
  return (rows as OvenBatchDetail[])[0] || null
}

export const createOvenBatch = async (data: { product_id: number; quantity: number; batch_date: string; employee_id: number; status?: string; notes?: string }) => {
  const query = `INSERT INTO oven_batches (product_id, quantity, batch_date, employee_id, status, notes) VALUES (?, ?, ?, ?, ?, ?)`
  const [result] = await db.query(query, [data.product_id, data.quantity, data.batch_date, data.employee_id, data.status || 'PENDING', data.notes || null])
  return result
}

export const updateOvenBatch = async (id: number, data: { status?: string; quantity?: number; notes?: string }) => {
  const fields: string[] = []; const values: any[] = []
  if (data.status) { fields.push('status = ?'); values.push(data.status) }
  if (data.quantity) { fields.push('quantity = ?'); values.push(data.quantity) }
  if (data.notes !== undefined) { fields.push('notes = ?'); values.push(data.notes) }
  if (fields.length === 0) return null
  values.push(id)
  const [result] = await db.query(`UPDATE oven_batches SET ${fields.join(', ')} WHERE id = ?`, values)
  return result
}

export const getDistributions = async (filters?: { branch_id?: number; status?: string; date_from?: string; date_to?: string }) => {
  let query = `
    SELECT d.*, b.name as branch_name,
           CONCAT(u.first_name, ' ', u.last_name) as distributed_by_name
    FROM distribution_orders d
    JOIN branches b ON d.branch_id = b.id
    JOIN users u ON d.distributed_by = u.id
    WHERE 1=1
  `
  const params: any[] = []
  if (filters?.branch_id) { query += ` AND d.branch_id = ?`; params.push(filters.branch_id) }
  if (filters?.status) { query += ` AND d.status = ?`; params.push(filters.status) }
  if (filters?.date_from) { query += ` AND d.distribution_date >= ?`; params.push(filters.date_from) }
  if (filters?.date_to) { query += ` AND d.distribution_date <= ?`; params.push(filters.date_to) }
  query += ` ORDER BY d.distribution_date DESC`
  const [rows] = await db.query(query, params)
  return rows as DistributionOrderDetail[]
}

export const getDistributionById = async (id: number) => {
  const query = `
    SELECT d.*, b.name as branch_name,
           CONCAT(u.first_name, ' ', u.last_name) as distributed_by_name
    FROM distribution_orders d
    JOIN branches b ON d.branch_id = b.id
    JOIN users u ON d.distributed_by = u.id
    WHERE d.id = ?
  `
  const [rows] = await db.query(query, [id])
  const dist = (rows as DistributionOrderDetail[])[0] || null
  if (dist) {
    const [items] = await db.query(
      `SELECT di.*, p.name as product_name FROM distribution_order_items di JOIN products p ON di.product_id = p.id WHERE di.distribution_order_id = ?`,
      [id]
    )
    dist.items = items as any[]
  }
  return dist
}

export const createDistribution = async (data: { branch_id: number; distributed_by: number; distribution_date: string; status?: string; notes?: string; items: { product_id: number; quantity: number }[] }) => {
  const conn = await db.getConnection()
  try {
    await conn.beginTransaction()
    const [result]: any = await conn.query(
      `INSERT INTO distribution_orders (branch_id, distributed_by, distribution_date, status, notes) VALUES (?, ?, ?, ?, ?)`,
      [data.branch_id, data.distributed_by, data.distribution_date, data.status || 'PENDING', data.notes || null]
    )
    const distId = result.insertId
    for (const item of data.items) {
      await conn.query(
        `INSERT INTO distribution_order_items (distribution_order_id, product_id, quantity) VALUES (?, ?, ?)`,
        [distId, item.product_id, item.quantity]
      )
    }
    await conn.commit()
    return { insertId: distId }
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

export const getBranchInventory = async (branch_id?: number) => {
  let query = `
    SELECT bi.*, b.name as branch_name, p.name as product_name
    FROM branch_inventory bi
    JOIN branches b ON bi.branch_id = b.id
    JOIN products p ON bi.product_id = p.id
    WHERE 1=1
  `
  const params: any[] = []
  if (branch_id) { query += ` AND bi.branch_id = ?`; params.push(branch_id) }
  query += ` ORDER BY b.name, p.name`
  const [rows] = await db.query(query, params)
  return rows as BranchInventory[]
}

export const getSuppliesUsage = async (months: number = 3) => {
  const query = `
    SELECT s.name as supply_name, s.unit,
           SUM(ps.quantity_used) as total_used,
           COUNT(DISTINCT DATE_FORMAT(ob.batch_date, '%Y-%m')) as months_count,
           ROUND(SUM(ps.quantity_used) / GREATEST(COUNT(DISTINCT DATE_FORMAT(ob.batch_date, '%Y-%m')), 1), 2) as avg_monthly
    FROM production_supplies ps
    JOIN supplies s ON ps.supply_id = s.id
    JOIN oven_batches ob ON ps.oven_batch_id = ob.id
    WHERE ob.batch_date >= DATE_SUB(CURDATE(), INTERVAL ? MONTH)
    GROUP BY s.id, s.name, s.unit
    ORDER BY total_used DESC
  `
  const [rows] = await db.query(query, [months])
  return rows
}

export const getProductionDashboard = async () => {
  const [totalProduced] = await db.query(`SELECT COALESCE(SUM(quantity), 0) as total FROM oven_batches WHERE status = 'COMPLETED' AND batch_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)`)
  const [totalDistributed] = await db.query(`SELECT COALESCE(SUM(di.quantity), 0) as total FROM distribution_order_items di JOIN distribution_orders d ON di.distribution_order_id = d.id WHERE d.status = 'DELIVERED' AND d.distribution_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)`)
  const [pendingBatches] = await db.query(`SELECT COUNT(*) as count FROM oven_batches WHERE status IN ('PENDING', 'IN_PROGRESS')`)
  const [todayProduction] = await db.query(`SELECT COALESCE(SUM(quantity), 0) as total FROM oven_batches WHERE batch_date = CURDATE()`)
  return {
    total_produced: (totalProduced as any[])[0]?.total || 0,
    total_distributed: (totalDistributed as any[])[0]?.total || 0,
    pending_batches: (pendingBatches as any[])[0]?.count || 0,
    today_production: (todayProduction as any[])[0]?.total || 0
  }
}
