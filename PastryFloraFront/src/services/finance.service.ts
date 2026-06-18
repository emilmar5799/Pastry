import api from '../api/axios'
import type { SupplyPurchase, FinancialTransaction, FinancialSummary, ProfitLoss, MonthlyBudget, CashFlow } from '../types/Finance'

export const getFinancialSummary = async (date_from?: string, date_to?: string): Promise<{ data: FinancialSummary }> => {
  const params = new URLSearchParams()
  if (date_from) params.append('date_from', date_from)
  if (date_to) params.append('date_to', date_to)
  const { data } = await api.get('/finance/summary', { params }); return data
}

export const getTransactions = async (filters?: { type?: string; category?: string; date_from?: string; date_to?: string }): Promise<{ data: FinancialTransaction[]; total: number }> => {
  const params = new URLSearchParams()
  if (filters?.type) params.append('type', filters.type)
  if (filters?.category) params.append('category', filters.category)
  if (filters?.date_from) params.append('date_from', filters.date_from)
  if (filters?.date_to) params.append('date_to', filters.date_to)
  const { data } = await api.get('/finance/transactions', { params }); return data
}

export const createTransaction = async (payload: Partial<FinancialTransaction>): Promise<any> => {
  const { data } = await api.post('/finance/transactions', payload); return data
}

export const getSupplyPurchases = async (filters?: { date_from?: string; date_to?: string }): Promise<{ data: SupplyPurchase[]; total: number }> => {
  const params = new URLSearchParams()
  if (filters?.date_from) params.append('date_from', filters.date_from)
  if (filters?.date_to) params.append('date_to', filters.date_to)
  const { data } = await api.get('/finance/supply-purchases', { params }); return data
}

export const createSupplyPurchase = async (payload: any): Promise<any> => {
  const { data } = await api.post('/finance/supply-purchases', payload); return data
}

export const getSupplyPurchaseById = async (id: number): Promise<{ data: SupplyPurchase }> => {
  const { data } = await api.get(`/finance/supply-purchases/${id}`); return data
}

export const getProfitLoss = async (year?: number, month?: number): Promise<{ data: ProfitLoss }> => {
  const params = new URLSearchParams()
  if (year) params.append('year', String(year))
  if (month) params.append('month', String(month))
  const { data } = await api.get('/finance/profit-loss', { params }); return data
}

export const getBudgets = async (year?: number, month?: number): Promise<{ data: MonthlyBudget[] }> => {
  const params = new URLSearchParams()
  if (year) params.append('year', String(year))
  if (month) params.append('month', String(month))
  const { data } = await api.get('/finance/budgets', { params }); return data
}

export const upsertBudget = async (payload: Partial<MonthlyBudget>): Promise<any> => {
  const { data } = await api.post('/finance/budgets', payload); return data
}

export const getCashFlow = async (months?: number): Promise<{ data: CashFlow[] }> => {
  const params = new URLSearchParams()
  if (months) params.append('months', String(months))
  const { data } = await api.get('/finance/cash-flow', { params }); return data
}

export const getPayrollCosts = async (year?: number, month?: number): Promise<{ data: any[] }> => {
  const params = new URLSearchParams()
  if (year) params.append('year', String(year))
  if (month) params.append('month', String(month))
  const { data } = await api.get('/finance/payroll-costs', { params }); return data
}
