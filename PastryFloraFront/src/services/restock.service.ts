import api from '../api/axios'
import type { RestockItem } from '../types/Restock'

export const getAll = async (): Promise<RestockItem[]> => {
  const { data } = await api.get('/restock')
  return data
}

export const getById = async (id: number): Promise<RestockItem> => {
  const { data } = await api.get(`/restock/${id}`)
  return data
}

export const create = async (payload: Partial<RestockItem>) => {
  const { data } = await api.post('/restock', payload)
  return data
}

export const update = async (id: number, payload: Partial<RestockItem>) => {
  const { data } = await api.put(`/restock/${id}`, payload)
  return data
}

export const remove = async (id: number) => {
  await api.delete(`/restock/${id}`)
}
