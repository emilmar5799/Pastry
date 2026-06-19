export interface InventoryItem {
  id: number
  product_name: string
  category?: string
  location?: string
  current_stock: number
  min_stock: number
  unit?: string
  lot?: string
  expiration_date?: string
  status: string
  created_at: string
  updated_at: string
}

export interface InventoryMovement {
  id: number
  item_id: number
  type: 'ENTRADA' | 'SALIDA' | 'TRANSFERENCIA'
  quantity: number
  from_location?: string
  to_location?: string
  notes?: string
  registered_by?: string
  created_at: string
  product_name?: string
}
