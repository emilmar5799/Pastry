export interface Carrier {
  id: number; name: string; phone?: string; vehicle_type?: string;
}

export interface Shipment {
  id: number; code: string; origin_branch_id: number; destination: string;
  destination_branch_id?: number; carrier_id: number; scheduled_date: string;
  delivered_date?: string; product_id: number; quantity: number;
  status: 'PROGRAMADO' | 'EN_CAMINO' | 'ENTREGADO' | 'RETRASADO' | 'CANCELADO';
  notes?: string; created_at: string;
  origin_branch_name?: string; destination_branch_name?: string;
  carrier_name?: string; product_name?: string; registered_by_name?: string;
  timeline?: ShipmentTimelineStep[];
}

export interface ShipmentTimelineStep {
  id: number; shipment_id: number;
  step: 'REGISTRADO' | 'ASIGNADO' | 'EN_CAMINO' | 'RECIBIDO' | 'CONFIRMADO';
  completed_at?: string; completed_by_name?: string; notes?: string;
}

export interface ScmEvent {
  id: number; code: string; name: string; customer_id: number; event_date: string;
  location: string; main_product_id: number;
  production_status: string; transport_status: string;
  responsible_id: number; delivery_route?: string; assembler?: string;
  observations?: string; confirmation_status?: string; created_at: string;
  customer_name?: string; customer_phone?: string; customer_email?: string;
  main_product_name?: string; responsible_name?: string;
  products?: EventProduct[];
}

export interface EventProduct {
  id: number; product_id: number; quantity: number;
  supply_details?: string; product_name?: string;
}

export interface TraceLot {
  id: number; code: string; product_id: number; quantity: number;
  overall_status: string; created_at: string;
  product_name?: string; event_code?: string; shipment_code?: string;
  steps?: TraceStep[];
}

export interface TraceStep {
  id: number; step_order: number; step_name: string;
  step_date?: string; responsible?: string; location?: string;
  status: 'COMPLETADO' | 'EN_PROCESO' | 'PENDIENTE'; observation?: string;
}

export interface ShipmentSummary {
  programados: number; en_camino: number; entregados_hoy: number;
  retrasados: number; total_mes: number;
}

export interface EventSummary {
  total: number; solicitados: number; aprobados: number;
  en_produccion: number; despachados: number; entregados: number;
}
