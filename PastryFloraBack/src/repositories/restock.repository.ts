import { db } from '../config/database'
import { RestockItem } from '../models/restock.model'

export const findAll = async (): Promise<RestockItem[]> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM restock_items ORDER BY date DESC, id DESC'
  )
  return rows as RestockItem[]
}

export const findById = async (id: number): Promise<RestockItem | null> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM restock_items WHERE id = ?',
    [id]
  )
  return rows.length ? rows[0] : null
}

export const create = async (data: Partial<RestockItem>) => {
  const [result]: any = await db.query(
    `INSERT INTO restock_items (code, item_name, type, location, current_stock, min_stock, suggested_qty, responsible, status, date)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [data.code, data.item_name, data.type, data.location, data.current_stock, data.min_stock, data.suggested_qty, data.responsible, data.status || 'Pendiente', data.date]
  )
  return result.insertId
}

export const update = async (id: number, data: Partial<RestockItem>) => {
  await db.query(
    `UPDATE restock_items
     SET code=?, item_name=?, type=?, location=?, current_stock=?, min_stock=?, suggested_qty=?, responsible=?, status=?, date=?
     WHERE id=?`,
    [data.code, data.item_name, data.type, data.location, data.current_stock, data.min_stock, data.suggested_qty, data.responsible, data.status, data.date, id]
  )
}

export const remove = async (id: number) => {
  await db.query('DELETE FROM restock_items WHERE id = ?', [id])
}
