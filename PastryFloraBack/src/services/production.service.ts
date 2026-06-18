import * as repo from '../repositories/production.repository'

export const getOvenBatches = async (filters?: any) => repo.getOvenBatches(filters)
export const getOvenBatchById = async (id: number) => { const b = await repo.getOvenBatchById(id); if (!b) throw new Error('Batch not found'); return b }
export const createOvenBatch = async (data: any) => repo.createOvenBatch(data)
export const updateOvenBatch = async (id: number, data: any) => { await getOvenBatchById(id); return repo.updateOvenBatch(id, data) }
export const getDistributions = async (filters?: any) => repo.getDistributions(filters)
export const getDistributionById = async (id: number) => { const d = await repo.getDistributionById(id); if (!d) throw new Error('Distribution not found'); return d }
export const createDistribution = async (data: any) => repo.createDistribution(data)
export const getBranchInventory = async (branch_id?: number) => repo.getBranchInventory(branch_id)
export const getSuppliesUsage = async (months?: number) => repo.getSuppliesUsage(months)
export const getProductionDashboard = async () => repo.getProductionDashboard()
