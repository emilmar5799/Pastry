import { Request, Response } from 'express'
import * as service from '../services/finance.service'

export const getFinancialSummary = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getFinancialSummary(req.query.date_from as string, req.query.date_to as string) }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const data = await service.getTransactions({ type: req.query.type as string, category: req.query.category as string, date_from: req.query.date_from as string, date_to: req.query.date_to as string })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const createTransaction = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.userId
    const r = await service.createTransaction({ ...req.body, registered_by: userId || req.body.registered_by })
    res.status(201).json({ message: 'Transacción registrada', data: r })
  } catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getSupplyPurchases = async (req: Request, res: Response) => {
  try {
    const data = await service.getSupplyPurchases({ date_from: req.query.date_from as string, date_to: req.query.date_to as string, supplier: req.query.supplier as string })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getSupplyPurchaseById = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getSupplyPurchaseById(Number(req.params.id)) }) }
  catch (err: any) { res.status(404).json({ message: err.message }) }
}

export const createSupplyPurchase = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.userId
    const r = await service.createSupplyPurchase({ ...req.body, registered_by: userId || req.body.registered_by })
    res.status(201).json({ message: 'Compra registrada', data: r })
  } catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getProfitLoss = async (req: Request, res: Response) => {
  try {
    const y = Number(req.query.year) || new Date().getFullYear()
    const m = Number(req.query.month) || new Date().getMonth() + 1
    res.json({ data: await service.getProfitLoss(y, m) })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getBudgets = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getBudgets(req.query.year ? Number(req.query.year) : undefined, req.query.month ? Number(req.query.month) : undefined) }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const upsertBudget = async (req: Request, res: Response) => {
  try { const r = await service.upsertBudget(req.body); res.json({ message: 'Presupuesto actualizado', data: r }) }
  catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getCashFlow = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getCashFlow(req.query.months ? Number(req.query.months) : 6) }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getPayrollCosts = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getPayrollCosts(req.query.year ? Number(req.query.year) : undefined, req.query.month ? Number(req.query.month) : undefined) }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}
