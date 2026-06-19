import { db } from '../config/database'
import { InventoryItem, InventoryMovement, MovementWithItem } from '../models/inventory.model'

// ========== ITEMS ==========

export const findAllItems = async (): Promise<InventoryItem[]> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM inventory_items ORDER BY product_name ASC'
  )
  return rows as InventoryItem[]
}

export const findItemById = async (id: number): Promise<InventoryItem | null> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM inventory_items WHERE id = ?',
    [id]
  )
  return rows.length ? rows[0] : null
}

export const createItem = async (data: Partial<InventoryItem>) => {
  const [result]: any = await db.query(
    `INSERT INTO inventory_items (product_name, category, location, current_stock, min_stock, unit, lot, expiration_date, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [data.product_name, data.category, data.location, data.current_stock, data.min_stock, data.unit, data.lot, data.expiration_date, data.status || 'Disponible']
  )
  return result.insertId
}

export const updateItem = async (id: number, data: Partial<InventoryItem>) => {
  await db.query(
    `UPDATE inventory_items
     SET product_name=?, category=?, location=?, current_stock=?, min_stock=?, unit=?, lot=?, expiration_date=?, status=?
     WHERE id=?`,
    [data.product_name, data.category, data.location, data.current_stock, data.min_stock, data.unit, data.lot, data.expiration_date, data.status, id]
  )
}

export const deleteItem = async (id: number) => {
  await db.query('DELETE FROM inventory_items WHERE id = ?', [id])
}

// ========== MOVEMENTS ==========

export const findAllMovements = async (itemId?: number): Promise<MovementWithItem[]> => {
  let sql = `SELECT m.*, i.product_name
             FROM inventory_movements m
             JOIN inventory_items i ON m.item_id = i.id`
  const params: any[] = []
  if (itemId) {
    sql += ' WHERE m.item_id = ?'
    params.push(itemId)
  }
  sql += ' ORDER BY m.created_at DESC'
  const [rows] = await db.query<any[]>(sql, params)
  return rows as MovementWithItem[]
}

export const createMovement = async (data: Partial<InventoryMovement>) => {
  const [result]: any = await db.query(
    `INSERT INTO inventory_movements (item_id, type, quantity, from_location, to_location, notes, registered_by)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [data.item_id, data.type, data.quantity, data.from_location, data.to_location, data.notes, data.registered_by]
  )
  return result.insertId
}
