export interface SupplyPurchase {
  id: number;
  supplier_name: string;
  purchase_date: Date;
  total_amount: number;
  payment_method: string;
  notes?: string;
  registered_by: number;
  created_at: Date;
}

export interface SupplyPurchaseDetail extends SupplyPurchase {
  registered_by_name?: string;
  items?: SupplyPurchaseItem[];
}

export interface SupplyPurchaseItem {
  id: number;
  purchase_id: number;
  supply_id: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
  supply_name?: string;
  unit?: string;
}

export interface MonthlyBudget {
  id: number;
  year: number;
  month: number;
  category: string;
  budgeted_amount: number;
  actual_amount: number;
  created_at: Date;
  updated_at: Date;
}

export interface FinancialTransaction {
  id: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
  description: string;
  amount: number;
  transaction_date: Date;
  reference_type?: string;
  reference_id?: number;
  registered_by?: number;
  created_at: Date;
}

export interface FinancialTransactionDetail extends FinancialTransaction {
  registered_by_name?: string;
}

export interface FinancialSummary {
  total_income: number;
  total_expenses: number;
  net_profit: number;
  income_by_category: { category: string; amount: number }[];
  expense_by_category: { category: string; amount: number }[];
}

export interface ProfitLoss {
  period: string;
  income: { category: string; amount: number }[];
  expenses: { category: string; amount: number }[];
  total_income: number;
  total_expenses: number;
  gross_profit: number;
  net_profit: number;
}

export interface CashFlow {
  month: string;
  income: number;
  expenses: number;
  net: number;
}
