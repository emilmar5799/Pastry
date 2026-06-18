export interface OvenBatch {
  id: number;
  product_id: number;
  quantity: number;
  batch_date: Date;
  employee_id: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  created_at: Date;
}

export interface OvenBatchDetail extends OvenBatch {
  product_name?: string;
  employee_name?: string;
  category?: string;
}

export interface ProductionSupply {
  id: number;
  oven_batch_id: number;
  supply_id: number;
  quantity_used: number;
}

export interface DistributionOrder {
  id: number;
  branch_id: number;
  distributed_by: number;
  distribution_date: Date;
  status: 'PENDING' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';
  notes?: string;
  created_at: Date;
}

export interface DistributionOrderDetail extends DistributionOrder {
  branch_name?: string;
  distributed_by_name?: string;
  items?: DistributionOrderItem[];
}

export interface DistributionOrderItem {
  id: number;
  distribution_order_id: number;
  product_id: number;
  quantity: number;
  product_name?: string;
}

export interface BranchInventory {
  id: number;
  branch_id: number;
  product_id: number;
  quantity: number;
  updated_at: Date;
  branch_name?: string;
  product_name?: string;
}
