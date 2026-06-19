import api from '../api/axios'
import type { InventoryItem, InventoryMovement } from '../types/Inventory'

export const getAll = async (): Promise<InventoryItem[]> => {
  const { data } = await api.get('/inventory')
  return data
}

export const getById = async (id: number): Promise<InventoryItem> => {
  const { data } = await api.get(`/inventory/${id}`)
  return data
}

export const create = async (payload: Partial<InventoryItem>) => {
  const { data } = await api.post('/inventory', payload)
  return data
}

export const update = async (id: number, payload: Partial<InventoryItem>) => {
  const { data } = await api.put(`/inventory/${id}`, payload)
  return data
}

export const remove = async (id: number) => {
  await api.delete(`/inventory/${id}`)
}

// Movements
export const getMovements = async (itemId?: number): Promise<InventoryMovement[]> => {
  const params = itemId ? { item_id: itemId } : {}
  const { data } = await api.get('/inventory/movements/all', { params })
  return data
}

export const registerEntry = async (payload: { item_id: number; quantity: number; notes?: string; registered_by?: string }) => {
  const { data } = await api.post('/inventory/movements/entry', payload)
  return data
}

export const registerExit = async (payload: { item_id: number; quantity: number; notes?: string; registered_by?: string }) => {
  const { data } = await api.post('/inventory/movements/exit', payload)
  return data
}

export const transferItem = async (payload: { item_id: number; quantity: number; to_location: string; notes?: string; registered_by?: string }) => {
  const { data } = await api.post('/inventory/movements/transfer', payload)
  return data
}
