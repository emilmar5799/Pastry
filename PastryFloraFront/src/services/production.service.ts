import api from '../api/axios'
import type { OvenBatch, DistributionOrder, BranchInventory, SupplyUsage, ProductionDashboard } from '../types/Production'

export const getOvenBatches = async (filters?: { status?: string; date_from?: string; date_to?: string }): Promise<{ data: OvenBatch[]; total: number }> => {
  const params = new URLSearchParams()
  if (filters?.status) params.append('status', filters.status)
  if (filters?.date_from) params.append('date_from', filters.date_from)
  if (filters?.date_to) params.append('date_to', filters.date_to)
  const { data } = await api.get('/production/oven-batches', { params })
  return data
}

export const getOvenBatchById = async (id: number): Promise<{ data: OvenBatch }> => {
  const { data } = await api.get(`/production/oven-batches/${id}`); return data
}

export const createOvenBatch = async (payload: Partial<OvenBatch>): Promise<any> => {
  const { data } = await api.post('/production/oven-batches', payload); return data
}

export const updateOvenBatch = async (id: number, payload: Partial<OvenBatch>): Promise<any> => {
  const { data } = await api.put(`/production/oven-batches/${id}`, payload); return data
}

export const getDistributions = async (filters?: { branch_id?: number; status?: string }): Promise<{ data: DistributionOrder[]; total: number }> => {
  const params = new URLSearchParams()
  if (filters?.branch_id) params.append('branch_id', String(filters.branch_id))
  if (filters?.status) params.append('status', filters.status)
  const { data } = await api.get('/production/distributions', { params }); return data
}

export const createDistribution = async (payload: any): Promise<any> => {
  const { data } = await api.post('/production/distributions', payload); return data
}

export const getDistributionById = async (id: number): Promise<{ data: DistributionOrder }> => {
  const { data } = await api.get(`/production/distributions/${id}`); return data
}

export const getBranchInventory = async (branch_id?: number): Promise<{ data: BranchInventory[] }> => {
  const params = new URLSearchParams()
  if (branch_id) params.append('branch_id', String(branch_id))
  const { data } = await api.get('/production/inventory', { params }); return data
}

export const getSuppliesUsage = async (months?: number): Promise<{ data: SupplyUsage[] }> => {
  const params = new URLSearchParams()
  if (months) params.append('months', String(months))
  const { data } = await api.get('/production/supplies-usage', { params }); return data
}

export const getProductionDashboard = async (): Promise<{ data: ProductionDashboard }> => {
  const { data } = await api.get('/production/dashboard'); return data
}
