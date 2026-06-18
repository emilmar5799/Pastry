import { Request, Response } from 'express'
import * as service from '../services/production.service'

export const getOvenBatches = async (req: Request, res: Response) => {
  try {
    const data = await service.getOvenBatches({ status: req.query.status as string, date_from: req.query.date_from as string, date_to: req.query.date_to as string })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getOvenBatchById = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getOvenBatchById(Number(req.params.id)) }) }
  catch (err: any) { res.status(404).json({ message: err.message }) }
}

export const createOvenBatch = async (req: Request, res: Response) => {
  try { const r = await service.createOvenBatch(req.body); res.status(201).json({ message: 'Lote creado', data: r }) }
  catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const updateOvenBatch = async (req: Request, res: Response) => {
  try { await service.updateOvenBatch(Number(req.params.id), req.body); res.json({ message: 'Lote actualizado' }) }
  catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getDistributions = async (req: Request, res: Response) => {
  try {
    const data = await service.getDistributions({ branch_id: req.query.branch_id ? Number(req.query.branch_id) : undefined, status: req.query.status as string, date_from: req.query.date_from as string, date_to: req.query.date_to as string })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getDistributionById = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getDistributionById(Number(req.params.id)) }) }
  catch (err: any) { res.status(404).json({ message: err.message }) }
}

export const createDistribution = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.userId
    const r = await service.createDistribution({ ...req.body, distributed_by: userId || req.body.distributed_by })
    res.status(201).json({ message: 'Distribución creada', data: r })
  } catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getBranchInventory = async (req: Request, res: Response) => {
  try {
    const data = await service.getBranchInventory(req.query.branch_id ? Number(req.query.branch_id) : undefined)
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getSuppliesUsage = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getSuppliesUsage(req.query.months ? Number(req.query.months) : 3) }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getProductionDashboard = async (_req: Request, res: Response) => {
  try { res.json({ data: await service.getProductionDashboard() }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}
