export interface Supplier {
  id: number
  name: string
  phone?: string
  email?: string
  main_supply?: string
  status: string
  last_purchase?: string
  rating?: number
  compliance?: number
  created_at: Date
}
