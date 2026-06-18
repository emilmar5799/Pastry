import api from '../api/axios'
import type { ManagementDashboard } from '../types/Management'

export const getDashboard = async (): Promise<{ data: ManagementDashboard }> => {
  const { data } = await api.get('/management/dashboard'); return data
}
