import { Request, Response } from 'express'
import * as service from '../services/supplier.service'

export const list = async (_req: Request, res: Response) => {
  try {
    const suppliers = await service.list()
    res.json(suppliers)
  } catch {
    res.status(500).json({ message: 'Error al obtener proveedores' })
  }
}

export const getById = async (req: Request, res: Response) => {
  try {
    const supplier = await service.getById(Number(req.params.id))
    res.json(supplier)
  } catch (err: any) {
    res.status(404).json({ message: err.message })
  }
}

export const create = async (req: Request, res: Response) => {
  try {
    const result = await service.create(req.body)
    res.status(201).json(result)
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const update = async (req: Request, res: Response) => {
  try {
    await service.update(Number(req.params.id), req.body)
    res.json({ message: 'Proveedor actualizado correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const remove = async (req: Request, res: Response) => {
  try {
    await service.remove(Number(req.params.id))
    res.json({ message: 'Proveedor eliminado correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}
