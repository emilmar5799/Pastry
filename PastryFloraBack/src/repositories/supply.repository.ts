import { db } from '../config/database'
import { Supply } from '../models/supply.model'

export const findAll = async (): Promise<Supply[]> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM supplies ORDER BY name ASC'
  )
  return rows as Supply[]
}

export const findById = async (id: number): Promise<Supply | null> => {
  const [rows] = await db.query<any[]>(
    'SELECT * FROM supplies WHERE id = ?',
    [id]
  )
  return rows.length ? rows[0] : null
}
