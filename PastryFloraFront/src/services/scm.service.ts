import api from '../api/axios'
import type { Shipment, ShipmentSummary, ScmEvent, EventSummary, TraceLot, Carrier } from '../types/Scm'

// ── Carriers ──

export const getCarriers = async (): Promise<{ data: Carrier[] }> => {
  const { data } = await api.get('/scm/carriers'); return data
}

// ── Shipments ──

export const getShipments = async (filters?: { status?: string }): Promise<{ data: Shipment[]; total: number }> => {
  const params = new URLSearchParams()
  if (filters?.status) params.append('status', filters.status)
  const { data } = await api.get('/scm/shipments', { params }); return data
}

export const getShipmentByCode = async (code: string): Promise<{ data: Shipment }> => {
  const { data } = await api.get(`/scm/shipments/${code}`); return data
}

export const createShipment = async (payload: any): Promise<any> => {
  const { data } = await api.post('/scm/shipments', payload); return data
}

export const getShipmentSummary = async (): Promise<{ data: ShipmentSummary }> => {
  const { data } = await api.get('/scm/shipments/summary'); return data
}

// ── Events ──

export const getEvents = async (filters?: { production_status?: string }): Promise<{ data: ScmEvent[]; total: number }> => {
  const params = new URLSearchParams()
  if (filters?.production_status) params.append('production_status', filters.production_status)
  const { data } = await api.get('/scm/events', { params }); return data
}

export const getEventByCode = async (code: string): Promise<{ data: ScmEvent }> => {
  const { data } = await api.get(`/scm/events/${code}`); return data
}

export const createEvent = async (payload: any): Promise<any> => {
  const { data } = await api.post('/scm/events', payload); return data
}

export const getEventSummary = async (): Promise<{ data: EventSummary }> => {
  const { data } = await api.get('/scm/events/summary'); return data
}

// ── Traceability ──

export const searchTraceLots = async (filters: { lot_code?: string; event_code?: string; shipment_code?: string }): Promise<{ data: TraceLot[] }> => {
  const params = new URLSearchParams()
  if (filters.lot_code) params.append('lot_code', filters.lot_code)
  if (filters.event_code) params.append('event_code', filters.event_code)
  if (filters.shipment_code) params.append('shipment_code', filters.shipment_code)
  const { data } = await api.get('/scm/traceability', { params }); return data
}

export const getTraceLotByCode = async (code: string): Promise<{ data: TraceLot }> => {
  const { data } = await api.get(`/scm/traceability/${code}`); return data
}
