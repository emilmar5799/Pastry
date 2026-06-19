import { db } from '../config/database'
import type { ShipmentDetail, ShipmentTimelineStep, ScmEventDetail, EventProduct, TraceLotDetail, TraceStep, Carrier } from '../models/scm.model'

// ── Carriers ──

export const getCarriers = async () => {
  const [rows] = await db.query(`SELECT * FROM carriers WHERE active = 1 ORDER BY name`)
  return rows as Carrier[]
}

// ── Shipments (Transporte) ──

export const getShipments = async (filters?: { status?: string; date_from?: string; date_to?: string }) => {
  let query = `
    SELECT s.*, ob.name as origin_branch_name, db2.name as destination_branch_name,
           c.name as carrier_name, p.name as product_name,
           CONCAT(u.first_name, ' ', u.last_name) as registered_by_name
    FROM shipments s
    JOIN branches ob ON s.origin_branch_id = ob.id
    LEFT JOIN branches db2 ON s.destination_branch_id = db2.id
    JOIN carriers c ON s.carrier_id = c.id
    JOIN products p ON s.product_id = p.id
    JOIN users u ON s.registered_by = u.id
    WHERE 1=1
  `
  const params: any[] = []
  if (filters?.status) { query += ` AND s.status = ?`; params.push(filters.status) }
  if (filters?.date_from) { query += ` AND s.scheduled_date >= ?`; params.push(filters.date_from) }
  if (filters?.date_to) { query += ` AND s.scheduled_date <= ?`; params.push(filters.date_to) }
  query += ` ORDER BY s.scheduled_date DESC`
  const [rows] = await db.query(query, params)
  return rows as ShipmentDetail[]
}

export const getShipmentByCode = async (code: string) => {
  const [rows] = await db.query(`
    SELECT s.*, ob.name as origin_branch_name, db2.name as destination_branch_name,
           c.name as carrier_name, p.name as product_name,
           CONCAT(u.first_name, ' ', u.last_name) as registered_by_name
    FROM shipments s
    JOIN branches ob ON s.origin_branch_id = ob.id
    LEFT JOIN branches db2 ON s.destination_branch_id = db2.id
    JOIN carriers c ON s.carrier_id = c.id
    JOIN products p ON s.product_id = p.id
    JOIN users u ON s.registered_by = u.id
    WHERE s.code = ?
  `, [code])
  const shipment = (rows as ShipmentDetail[])[0] || null
  if (shipment) {
    const [steps] = await db.query(`
      SELECT st.*, CONCAT(u.first_name, ' ', u.last_name) as completed_by_name
      FROM shipment_timeline st
      LEFT JOIN users u ON st.completed_by = u.id
      WHERE st.shipment_id = ?
      ORDER BY FIELD(st.step, 'REGISTRADO','ASIGNADO','EN_CAMINO','RECIBIDO','CONFIRMADO')
    `, [shipment.id])
    shipment.timeline = steps as ShipmentTimelineStep[]
  }
  return shipment
}

export const createShipment = async (data: { code: string; origin_branch_id: number; destination: string; destination_branch_id?: number; carrier_id: number; scheduled_date: string; product_id: number; quantity: number; registered_by: number; notes?: string }) => {
  const conn = await db.getConnection()
  try {
    await conn.beginTransaction()
    const [result]: any = await conn.query(
      `INSERT INTO shipments (code, origin_branch_id, destination, destination_branch_id, carrier_id, scheduled_date, product_id, quantity, status, notes, registered_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PROGRAMADO', ?, ?)`,
      [data.code, data.origin_branch_id, data.destination, data.destination_branch_id || null, data.carrier_id, data.scheduled_date, data.product_id, data.quantity, data.notes || null, data.registered_by]
    )
    const shipmentId = result.insertId
    const steps = ['REGISTRADO', 'ASIGNADO', 'EN_CAMINO', 'RECIBIDO', 'CONFIRMADO']
    for (const step of steps) {
      const completedAt = step === 'REGISTRADO' ? new Date().toISOString().slice(0, 19).replace('T', ' ') : null
      const completedBy = step === 'REGISTRADO' ? data.registered_by : null
      await conn.query(
        `INSERT INTO shipment_timeline (shipment_id, step, completed_at, completed_by) VALUES (?, ?, ?, ?)`,
        [shipmentId, step, completedAt, completedBy]
      )
    }
    await conn.commit()
    return { insertId: shipmentId }
  } catch (err) { await conn.rollback(); throw err }
  finally { conn.release() }
}

export const updateShipmentStatus = async (id: number, status: string) => {
  const [result] = await db.query(`UPDATE shipments SET status = ? WHERE id = ?`, [status, id])
  return result
}

export const getShipmentSummary = async () => {
  const [rows] = await db.query(`
    SELECT
      SUM(status = 'PROGRAMADO') as programados,
      SUM(status = 'EN_CAMINO') as en_camino,
      SUM(status = 'ENTREGADO' AND DATE(delivered_date) = CURDATE()) as entregados_hoy,
      SUM(status = 'RETRASADO') as retrasados,
      COUNT(*) as total_mes
    FROM shipments
    WHERE scheduled_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
  `)
  return (rows as any[])[0]
}

// ── Events (Eventos) ──

export const getEvents = async (filters?: { production_status?: string; transport_status?: string }) => {
  let query = `
    SELECT e.*, c.name as customer_name, c.phone as customer_phone, c.email as customer_email,
           p.name as main_product_name,
           CONCAT(u.first_name, ' ', u.last_name) as responsible_name
    FROM events e
    JOIN customers c ON e.customer_id = c.id
    JOIN products p ON e.main_product_id = p.id
    JOIN users u ON e.responsible_id = u.id
    WHERE 1=1
  `
  const params: any[] = []
  if (filters?.production_status) { query += ` AND e.production_status = ?`; params.push(filters.production_status) }
  if (filters?.transport_status) { query += ` AND e.transport_status = ?`; params.push(filters.transport_status) }
  query += ` ORDER BY e.event_date ASC`
  const [rows] = await db.query(query, params)
  return rows as ScmEventDetail[]
}

export const getEventByCode = async (code: string) => {
  const [rows] = await db.query(`
    SELECT e.*, c.name as customer_name, c.phone as customer_phone, c.email as customer_email,
           p.name as main_product_name,
           CONCAT(u.first_name, ' ', u.last_name) as responsible_name
    FROM events e
    JOIN customers c ON e.customer_id = c.id
    JOIN products p ON e.main_product_id = p.id
    JOIN users u ON e.responsible_id = u.id
    WHERE e.code = ?
  `, [code])
  const event = (rows as ScmEventDetail[])[0] || null
  if (event) {
    const [products] = await db.query(`
      SELECT ep.*, p.name as product_name
      FROM event_products ep
      JOIN products p ON ep.product_id = p.id
      WHERE ep.event_id = ?
    `, [event.id])
    event.products = products as EventProduct[]
  }
  return event
}

export const createEvent = async (data: { code: string; name: string; customer_id: number; event_date: string; location: string; main_product_id: number; responsible_id: number; delivery_route?: string; assembler?: string; observations?: string; products?: { product_id: number; quantity: number; supply_details?: string }[] }) => {
  const conn = await db.getConnection()
  try {
    await conn.beginTransaction()
    const [result]: any = await conn.query(
      `INSERT INTO events (code, name, customer_id, event_date, location, main_product_id, responsible_id, delivery_route, assembler, observations)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.code, data.name, data.customer_id, data.event_date, data.location, data.main_product_id, data.responsible_id, data.delivery_route || null, data.assembler || null, data.observations || null]
    )
    const eventId = result.insertId
    if (data.products) {
      for (const p of data.products) {
        await conn.query(
          `INSERT INTO event_products (event_id, product_id, quantity, supply_details) VALUES (?, ?, ?, ?)`,
          [eventId, p.product_id, p.quantity, p.supply_details || null]
        )
      }
    }
    await conn.commit()
    return { insertId: eventId }
  } catch (err) { await conn.rollback(); throw err }
  finally { conn.release() }
}

export const getEventSummary = async () => {
  const [rows] = await db.query(`
    SELECT
      COUNT(*) as total,
      SUM(production_status = 'SOLICITADO') as solicitados,
      SUM(production_status = 'APROBADO') as aprobados,
      SUM(production_status = 'EN_PRODUCCION') as en_produccion,
      SUM(production_status = 'DESPACHADO') as despachados,
      SUM(production_status = 'ENTREGADO') as entregados
    FROM events
  `)
  return (rows as any[])[0]
}

// ── Traceability (Trazabilidad) ──

export const searchTraceLots = async (filters: { lot_code?: string; product_code?: string; event_code?: string; shipment_code?: string }) => {
  let query = `
    SELECT tl.*, p.name as product_name,
           ev.code as event_code, sh.code as shipment_code
    FROM trace_lots tl
    JOIN products p ON tl.product_id = p.id
    LEFT JOIN events ev ON tl.event_id = ev.id
    LEFT JOIN shipments sh ON tl.shipment_id = sh.id
    WHERE 1=1
  `
  const params: any[] = []
  if (filters.lot_code) { query += ` AND tl.code = ?`; params.push(filters.lot_code) }
  if (filters.event_code) { query += ` AND ev.code = ?`; params.push(filters.event_code) }
  if (filters.shipment_code) { query += ` AND sh.code = ?`; params.push(filters.shipment_code) }
  query += ` ORDER BY tl.created_at DESC`
  const [rows] = await db.query(query, params)
  return rows as TraceLotDetail[]
}

export const getTraceLotByCode = async (code: string) => {
  const [rows] = await db.query(`
    SELECT tl.*, p.name as product_name,
           ev.code as event_code, sh.code as shipment_code
    FROM trace_lots tl
    JOIN products p ON tl.product_id = p.id
    LEFT JOIN events ev ON tl.event_id = ev.id
    LEFT JOIN shipments sh ON tl.shipment_id = sh.id
    WHERE tl.code = ?
  `, [code])
  const lot = (rows as TraceLotDetail[])[0] || null
  if (lot) {
    const [steps] = await db.query(
      `SELECT * FROM trace_steps WHERE trace_lot_id = ? ORDER BY step_order ASC`, [lot.id]
    )
    lot.steps = steps as TraceStep[]
  }
  return lot
}
