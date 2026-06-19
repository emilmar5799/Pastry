export interface Carrier {
  id: number; name: string; phone?: string; vehicle_type?: string; active: boolean; created_at: string;
}

export interface Shipment {
  id: number; code: string; origin_branch_id: number; destination: string; destination_branch_id?: number;
  carrier_id: number; scheduled_date: string; delivered_date?: string; product_id: number; quantity: number;
  status: 'PROGRAMADO' | 'EN_CAMINO' | 'ENTREGADO' | 'RETRASADO' | 'CANCELADO';
  notes?: string; registered_by: number; created_at: string;
}

export interface ShipmentDetail extends Shipment {
  origin_branch_name?: string; destination_branch_name?: string;
  carrier_name?: string; product_name?: string; registered_by_name?: string;
  timeline?: ShipmentTimelineStep[];
}

export interface ShipmentTimelineStep {
  id: number; shipment_id: number;
  step: 'REGISTRADO' | 'ASIGNADO' | 'EN_CAMINO' | 'RECIBIDO' | 'CONFIRMADO';
  completed_at?: string; completed_by?: number; completed_by_name?: string; notes?: string;
}

export interface ScmEvent {
  id: number; code: string; name: string; customer_id: number; event_date: string;
  location: string; main_product_id: number;
  production_status: 'SOLICITADO' | 'APROBADO' | 'EN_PRODUCCION' | 'TERMINADO' | 'DESPACHADO' | 'ENTREGADO';
  transport_status: 'PENDIENTE' | 'PROGRAMADO' | 'EN_CAMINO' | 'ENTREGADO';
  responsible_id: number; delivery_route?: string; assembler?: string;
  observations?: string; confirmation_status?: string; created_at: string;
}

export interface ScmEventDetail extends ScmEvent {
  customer_name?: string; customer_phone?: string; customer_email?: string;
  main_product_name?: string; responsible_name?: string;
  products?: EventProduct[];
}

export interface EventProduct {
  id: number; event_id: number; product_id: number; quantity: number;
  supply_details?: string; product_name?: string;
}

export interface TraceLot {
  id: number; code: string; product_id: number; quantity: number;
  oven_batch_id?: number; event_id?: number; shipment_id?: number;
  overall_status: 'EN_PROCESO' | 'EN_TRANSITO' | 'ENTREGADO' | 'COMPLETADO';
  created_at: string;
}

export interface TraceLotDetail extends TraceLot {
  product_name?: string; event_code?: string; shipment_code?: string;
  steps?: TraceStep[];
}

export interface TraceStep {
  id: number; trace_lot_id: number; step_order: number; step_name: string;
  step_date?: string; responsible?: string; location?: string;
  status: 'COMPLETADO' | 'EN_PROCESO' | 'PENDIENTE'; observation?: string;
}
