import { useState, useEffect } from 'react'
import { TruckIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as ProductionService from '../../services/production.service'
import type { DistributionOrder } from '../../types/Production'

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800', IN_TRANSIT: 'bg-blue-100 text-blue-800',
  DELIVERED: 'bg-green-100 text-green-800', CANCELLED: 'bg-red-100 text-red-800'
}
const statusLabels: Record<string, string> = {
  PENDING: 'Pendiente', IN_TRANSIT: 'En Tránsito', DELIVERED: 'Entregado', CANCELLED: 'Cancelado'
}

export default function Distribution() {
  const [distributions, setDistributions] = useState<DistributionOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await ProductionService.getDistributions(filter ? { status: filter } : undefined)
      setDistributions(res.data)
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [filter])

  const fmtDate = (d: string) => new Date(d).toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-500/10 to-blue-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
              <TruckIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Distribución por Sucursales</h1>
              <p className="text-gray-600 mt-1">Envío de productos del horno a cada sucursal</p>
            </div>
          </div>
          <button onClick={fetch} className="p-3 text-gray-500 hover:text-indigo-600 hover:bg-white rounded-xl transition-all shadow-sm">
            <ArrowPathIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Órdenes de Distribución</h2>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option value="">Todos</option>
            <option value="PENDING">Pendientes</option>
            <option value="IN_TRANSIT">En Tránsito</option>
            <option value="DELIVERED">Entregados</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['ID', 'Sucursal', 'Fecha', 'Distribuido por', 'Estado', 'Notas'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {distributions.map(d => (
                  <tr key={d.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">#{d.id}</td>
                    <td className="py-3 px-4 font-medium text-indigo-700">{d.branch_name}</td>
                    <td className="py-3 px-4 text-sm">{fmtDate(d.distribution_date)}</td>
                    <td className="py-3 px-4 text-sm">{d.distributed_by_name}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[d.status]}`}>{statusLabels[d.status]}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{d.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {distributions.length === 0 && <p className="text-center py-8 text-gray-400">No hay distribuciones</p>}
          </div>
        )}
      </div>
    </div>
  )
}
