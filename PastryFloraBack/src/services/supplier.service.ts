import * as repo from '../repositories/supplier.repository'

export const list = async () => {
  return repo.findAll()
}

export const getById = async (id: number) => {
  const supplier = await repo.findById(id)
  if (!supplier) throw new Error('Proveedor no encontrado')
  return supplier
}

export const create = async (data: any) => {
  if (!data.name) throw new Error('El nombre del proveedor es obligatorio')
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
