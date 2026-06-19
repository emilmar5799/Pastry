import * as repo from '../repositories/scm.repository'

// ── Carriers ──
export const getCarriers = async () => repo.getCarriers()

// ── Shipments ──
export const getShipments = async (filters?: any) => repo.getShipments(filters)
export const getShipmentByCode = async (code: string) => {
  const s = await repo.getShipmentByCode(code); if (!s) throw new Error('Shipment not found'); return s
}
export const createShipment = async (data: any) => repo.createShipment(data)
export const updateShipmentStatus = async (id: number, status: string) => repo.updateShipmentStatus(id, status)
export const getShipmentSummary = async () => repo.getShipmentSummary()

// ── Events ──
export const getEvents = async (filters?: any) => repo.getEvents(filters)
export const getEventByCode = async (code: string) => {
  const e = await repo.getEventByCode(code); if (!e) throw new Error('Event not found'); return e
}
export const createEvent = async (data: any) => repo.createEvent(data)
export const getEventSummary = async () => repo.getEventSummary()

// ── Traceability ──
export const searchTraceLots = async (filters: any) => repo.searchTraceLots(filters)
export const getTraceLotByCode = async (code: string) => {
  const t = await repo.getTraceLotByCode(code); if (!t) throw new Error('Trace lot not found'); return t
}
