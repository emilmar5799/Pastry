import api from '../api/axios'
import type { Supply } from '../types/Supply'

const SupplyService = {
  getAll: async (): Promise<Supply[]> => {
    const { data } = await api.get('/supplies')
    return data
  },
}

export default SupplyService
