export interface KPI {
  label: string;
  value: number;
  change?: number;
  trend?: 'up' | 'down' | 'stable';
  formatted?: string;
}

export interface ManagementDashboard {
  kpis: KPI[];
  payroll_summary: {
    total_monthly_cost: number;
    total_employees: number;
    pending_payrolls: number;
    paid_payrolls: number;
  };
  supply_costs: {
    current_month: number;
    previous_month: number;
    change_percentage: number;
  };
  production_summary: {
    total_produced: number;
    total_distributed: number;
    efficiency: number;
  };
  branch_comparison: {
    branch_name: string;
    sales: number;
    inventory: number;
    distributions: number;
  }[];
  monthly_trends: {
    month: string;
    income: number;
    expenses: number;
    profit: number;
  }[];
  alerts: {
    type: 'warning' | 'danger' | 'info';
    message: string;
    category: string;
  }[];
  supply_usage: {
    supply_name: string;
    quantity_used: number;
    unit: string;
    avg_monthly: number;
  }[];
}
