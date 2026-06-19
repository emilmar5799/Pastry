import * as supplyRepo from '../repositories/supply.repository'

export const listSupplies = async () => {
  return supplyRepo.findAll()
}

export const getSupply = async (id: number) => {
  const supply = await supplyRepo.findById(id)
  if (!supply) {
    throw new Error('Supply not found')
  }
  return supply
}
