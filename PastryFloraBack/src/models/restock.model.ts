export interface RestockItem {
  id: number
  code?: string
  item_name: string
  type?: string
  location?: string
  current_stock: number
  min_stock: number
  suggested_qty?: number
  responsible?: string
  status: string
  date?: string
  created_at: Date
}
