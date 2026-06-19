import { db } from '../config/database'
import { Supplier } from '../models/supplier.model'

export const findAll = async (): Promise<Supplier[]> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM suppliers ORDER BY created_at DESC'
  )
  return rows as Supplier[]
}

export const findById = async (id: number): Promise<Supplier | null> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM suppliers WHERE id = ?',
    [id]
  )
  return rows.length ? rows[0] : null
}

export const create = async (data: Partial<Supplier>) => {
  const [result]: any = await db.query(
    `INSERT INTO suppliers (name, phone, email, main_supply, status, last_purchase, rating, compliance)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [data.name, data.phone, data.email, data.main_supply, data.status || 'Activo', data.last_purchase, data.rating, data.compliance]
  )
  return result.insertId
}

export const update = async (id: number, data: Partial<Supplier>) => {
  await db.query(
    `UPDATE suppliers
     SET name=?, phone=?, email=?, main_supply=?, status=?, last_purchase=?, rating=?, compliance=?
     WHERE id=?`,
    [data.name, data.phone, data.email, data.main_supply, data.status, data.last_purchase, data.rating, data.compliance, id]
  )
}

export const remove = async (id: number) => {
  await db.query('DELETE FROM suppliers WHERE id = ?', [id])
}
