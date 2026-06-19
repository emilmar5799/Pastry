import * as repo from '../repositories/inventory.repository'

// ========== ITEMS ==========

export const listItems = async () => {
  return repo.findAllItems()
}

export const getItem = async (id: number) => {
  const item = await repo.findItemById(id)
  if (!item) throw new Error('Ítem de inventario no encontrado')
  return item
}

export const createItem = async (data: any) => {
  if (!data.product_name) throw new Error('El nombre del producto es obligatorio')
  const id = await repo.createItem(data)
  return { id }
}

export const updateItem = async (id: number, data: any) => {
  await getItem(id)
  await repo.updateItem(id, data)
}

export const deleteItem = async (id: number) => {
  await getItem(id)
  await repo.deleteItem(id)
}

// ========== MOVEMENTS ==========

export const listMovements = async (itemId?: number) => {
  return repo.findAllMovements(itemId)
}

const buildUpdateData = (item: any, overrides: any) => ({
  product_name: item.product_name,
  category: item.category,
  location: overrides.location !== undefined ? overrides.location : item.location,
  current_stock: overrides.current_stock !== undefined ? overrides.current_stock : item.current_stock,
  min_stock: item.min_stock,
  unit: item.unit,
  lot: item.lot,
  expiration_date: item.expiration_date,
  status: item.status,
})

export const registerEntry = async (data: any) => {
  if (!data.item_id || !data.quantity) throw new Error('item_id y quantity son obligatorios')
  const item = await getItem(data.item_id)

  await repo.createMovement({
    item_id: data.item_id,
    type: 'ENTRADA',
    quantity: data.quantity,
    notes: data.notes,
    registered_by: data.registered_by
  })

  const newStock = Number(item.current_stock) + Number(data.quantity)
  await repo.updateItem(data.item_id, buildUpdateData(item, { current_stock: newStock }))
}

export const registerExit = async (data: any) => {
  if (!data.item_id || !data.quantity) throw new Error('item_id y quantity son obligatorios')
  const item = await getItem(data.item_id)
  const newStock = Number(item.current_stock) - Number(data.quantity)
  if (newStock < 0) throw new Error('Stock insuficiente para esta salida')

  await repo.createMovement({
    item_id: data.item_id,
    type: 'SALIDA',
    quantity: data.quantity,
    notes: data.notes,
    registered_by: data.registered_by
  })

  await repo.updateItem(data.item_id, buildUpdateData(item, { current_stock: newStock }))
}

export const transferItem = async (data: any) => {
  if (!data.item_id || !data.quantity || !data.to_location) throw new Error('item_id, quantity y to_location son obligatorios')
  const item = await getItem(data.item_id)
  const newStock = Number(item.current_stock) - Number(data.quantity)
  if (newStock < 0) throw new Error('Stock insuficiente para la transferencia')

  await repo.createMovement({
    item_id: data.item_id,
    type: 'TRANSFERENCIA',
    quantity: data.quantity,
    from_location: item.location,
    to_location: data.to_location,
    notes: data.notes,
    registered_by: data.registered_by
  })

  await repo.updateItem(data.item_id, buildUpdateData(item, { current_stock: newStock, location: data.to_location }))
}
