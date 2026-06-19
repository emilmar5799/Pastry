import { Request, Response } from 'express'
import * as service from '../services/scm.service'

// ── Carriers ──

export const getCarriers = async (_req: Request, res: Response) => {
  try { res.json({ data: await service.getCarriers() }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

// ── Shipments (Transporte) ──

export const getShipments = async (req: Request, res: Response) => {
  try {
    const data = await service.getShipments({ status: req.query.status as string, date_from: req.query.date_from as string, date_to: req.query.date_to as string })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getShipmentByCode = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getShipmentByCode(req.params.code) }) }
  catch (err: any) { res.status(404).json({ message: err.message }) }
}

export const createShipment = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.userId
    const r = await service.createShipment({ ...req.body, registered_by: userId || req.body.registered_by })
    res.status(201).json({ message: 'Traslado creado', data: r })
  } catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const updateShipmentStatus = async (req: Request, res: Response) => {
  try {
    await service.updateShipmentStatus(Number(req.params.id), req.body.status)
    res.json({ message: 'Estado actualizado' })
  } catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getShipmentSummary = async (_req: Request, res: Response) => {
  try { res.json({ data: await service.getShipmentSummary() }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

// ── Events (Eventos) ──

export const getEvents = async (req: Request, res: Response) => {
  try {
    const data = await service.getEvents({ production_status: req.query.production_status as string, transport_status: req.query.transport_status as string })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getEventByCode = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getEventByCode(req.params.code) }) }
  catch (err: any) { res.status(404).json({ message: err.message }) }
}

export const createEvent = async (req: Request, res: Response) => {
  try {
    const r = await service.createEvent(req.body)
    res.status(201).json({ message: 'Evento creado', data: r })
  } catch (err: any) { res.status(400).json({ message: err.message }) }
}

export const getEventSummary = async (_req: Request, res: Response) => {
  try { res.json({ data: await service.getEventSummary() }) }
  catch (err: any) { res.status(500).json({ message: err.message }) }
}

// ── Traceability (Trazabilidad) ──

export const searchTraceLots = async (req: Request, res: Response) => {
  try {
    const data = await service.searchTraceLots({
      lot_code: req.query.lot_code as string,
      event_code: req.query.event_code as string,
      shipment_code: req.query.shipment_code as string
    })
    res.json({ data, total: (data as any[]).length })
  } catch (err: any) { res.status(500).json({ message: err.message }) }
}

export const getTraceLotByCode = async (req: Request, res: Response) => {
  try { res.json({ data: await service.getTraceLotByCode(req.params.code) }) }
  catch (err: any) { res.status(404).json({ message: err.message }) }
}
