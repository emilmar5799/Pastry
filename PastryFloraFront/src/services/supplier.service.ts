import api from '../api/axios'
import type { Supplier } from '../types/Supplier'

export const getAll = async (): Promise<Supplier[]> => {
  const { data } = await api.get('/suppliers')
  return data
}

export const getById = async (id: number): Promise<Supplier> => {
  const { data } = await api.get(`/suppliers/${id}`)
  return data
}

export const create = async (payload: Partial<Supplier>) => {
  const { data } = await api.post('/suppliers', payload)
  return data
}

export const update = async (id: number, payload: Partial<Supplier>) => {
  const { data } = await api.put(`/suppliers/${id}`, payload)
  return data
}

export const remove = async (id: number) => {
  await api.delete(`/suppliers/${id}`)
}
