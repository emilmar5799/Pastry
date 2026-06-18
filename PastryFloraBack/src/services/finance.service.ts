import * as repo from '../repositories/finance.repository'

export const getSupplyPurchases = async (filters?: any) => repo.getSupplyPurchases(filters)
export const getSupplyPurchaseById = async (id: number) => { const p = await repo.getSupplyPurchaseById(id); if (!p) throw new Error('Purchase not found'); return p }
export const createSupplyPurchase = async (data: any) => repo.createSupplyPurchase(data)
export const getTransactions = async (filters?: any) => repo.getTransactions(filters)
export const createTransaction = async (data: any) => repo.createTransaction(data)
export const getFinancialSummary = async (date_from?: string, date_to?: string) => repo.getFinancialSummary(date_from, date_to)
export const getProfitLoss = async (year: number, month: number) => repo.getProfitLoss(year, month)
export const getBudgets = async (year?: number, month?: number) => repo.getBudgets(year, month)
export const upsertBudget = async (data: any) => repo.upsertBudget(data)
export const getCashFlow = async (months?: number) => repo.getCashFlow(months)
export const getPayrollCosts = async (year?: number, month?: number) => repo.getPayrollCosts(year, month)
