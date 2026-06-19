import { Request, Response } from 'express'
import * as service from '../services/inventory.service'

// ========== ITEMS ==========

export const list = async (_req: Request, res: Response) => {
  try {
    const items = await service.listItems()
    res.json(items)
  } catch {
    res.status(500).json({ message: 'Error al obtener inventario' })
  }
}

export const getById = async (req: Request, res: Response) => {
  try {
    const item = await service.getItem(Number(req.params.id))
    res.json(item)
  } catch (err: any) {
    res.status(404).json({ message: err.message })
  }
}

export const create = async (req: Request, res: Response) => {
  try {
    const result = await service.createItem(req.body)
    res.status(201).json(result)
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const update = async (req: Request, res: Response) => {
  try {
    await service.updateItem(Number(req.params.id), req.body)
    res.json({ message: 'Ítem actualizado correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const remove = async (req: Request, res: Response) => {
  try {
    await service.deleteItem(Number(req.params.id))
    res.json({ message: 'Ítem eliminado correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

// ========== MOVEMENTS ==========

export const movements = async (req: Request, res: Response) => {
  try {
    const itemId = req.query.item_id ? Number(req.query.item_id) : undefined
    const data = await service.listMovements(itemId)
    res.json(data)
  } catch {
    res.status(500).json({ message: 'Error al obtener movimientos' })
  }
}

export const entry = async (req: Request, res: Response) => {
  try {
    await service.registerEntry(req.body)
    res.json({ message: 'Entrada registrada correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const exit = async (req: Request, res: Response) => {
  try {
    await service.registerExit(req.body)
    res.json({ message: 'Salida registrada correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const transfer = async (req: Request, res: Response) => {
  try {
    await service.transferItem(req.body)
    res.json({ message: 'Transferencia realizada correctamente' })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}
