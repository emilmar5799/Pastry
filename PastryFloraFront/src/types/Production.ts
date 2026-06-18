export interface OvenBatch {
  id: number; product_id: number; quantity: number; batch_date: string;
  employee_id: number; status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  notes?: string; created_at: string; product_name?: string; employee_name?: string; category?: string;
}

export interface DistributionOrder {
  id: number; branch_id: number; distributed_by: number; distribution_date: string;
  status: 'PENDING' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';
  notes?: string; created_at: string; branch_name?: string; distributed_by_name?: string;
  items?: DistributionOrderItem[];
}

export interface DistributionOrderItem {
  id: number; distribution_order_id: number; product_id: number; quantity: number; product_name?: string;
}

export interface BranchInventory {
  id: number; branch_id: number; product_id: number; quantity: number;
  updated_at: string; branch_name?: string; product_name?: string;
}

export interface SupplyUsage {
  supply_name: string; unit: string; total_used: number; avg_monthly: number; months_count: number;
}

export interface ProductionDashboard {
  total_produced: number; total_distributed: number; pending_batches: number; today_production: number;
}
