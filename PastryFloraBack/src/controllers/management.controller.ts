import { Request, Response } from 'express'
import * as service from '../services/management.service'

export const getDashboard = async (_req: Request, res: Response) => {
  try { res.json({ data: await service.getDashboardData() }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}
