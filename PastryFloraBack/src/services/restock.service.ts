import * as repo from '../repositories/restock.repository'

export const list = async () => {
  return repo.findAll()
}

export const getById = async (id: number) => {
  const item = await repo.findById(id)
  if (!item) throw new Error('Ítem de reabastecimiento no encontrado')
  return item
}

export const create = async (data: any) => {
  if (!data.item_name) throw new Error('El nombre del ítem es obligatorio')
  const id = await repo.create(data)
  return { id }
}

export const update = async (id: number, data: any) => {
  await getById(id)
  await repo.update(id, data)
}

export const remove = async (id: number) => {
  await getById(id)
  await repo.remove(id)
}
