import { Request, Response } from 'express';
import * as supplyService from '../services/supply.service';

export const list = async (_req: Request, res: Response) => {
  const supplies = await supplyService.listSupplies();
  res.json(supplies);
};
