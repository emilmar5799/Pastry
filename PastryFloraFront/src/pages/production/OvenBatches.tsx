import { useState, useEffect } from 'react'
import { FireIcon, PlusIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as ProductionService from '../../services/production.service'
import type { OvenBatch, ProductionDashboard } from '../../types/Production'

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800', IN_PROGRESS: 'bg-blue-100 text-blue-800',
  COMPLETED: 'bg-green-100 text-green-800', CANCELLED: 'bg-red-100 text-red-800'
}
const statusLabels: Record<string, string> = {
  PENDING: 'Pendiente', IN_PROGRESS: 'En Proceso', COMPLETED: 'Completado', CANCELLED: 'Cancelado'
}

export default function OvenBatches() {
  const [batches, setBatches] = useState<OvenBatch[]>([])
  const [dashboard, setDashboard] = useState<ProductionDashboard | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  const fetch = async () => {
    setLoading(true)
    try {
      const [bRes, dRes] = await Promise.all([
        ProductionService.getOvenBatches(filter ? { status: filter } : undefined),
        ProductionService.getProductionDashboard()
      ])
      setBatches(bRes.data); setDashboard(dRes.data)
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [filter])

  const fmtDate = (d: string) => new Date(d).toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-500/10 to-amber-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-sm">
              <FireIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Horno - Lotes de Producción</h1>
              <p className="text-gray-600 mt-1">Gestión de la producción de tortas</p>
            </div>
          </div>
          <button onClick={fetch} className="p-3 text-gray-500 hover:text-orange-600 hover:bg-white rounded-xl transition-all shadow-sm">
            <ArrowPathIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {dashboard && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Producido (30d)', value: dashboard.total_produced, color: 'green' },
            { label: 'Distribuido (30d)', value: dashboard.total_distributed, color: 'blue' },
            { label: 'Lotes Pendientes', value: dashboard.pending_batches, color: 'amber' },
            { label: 'Producción Hoy', value: dashboard.today_production, color: 'orange' },
          ].map((s, i) => (
            <div key={i} className={`bg-white rounded-xl shadow-lg p-5 border-l-4 border-${s.color}-500`}>
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{s.value} uds</p>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Lotes de Horno</h2>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option value="">Todos</option>
            <option value="PENDING">Pendientes</option>
            <option value="IN_PROGRESS">En Proceso</option>
            <option value="COMPLETED">Completados</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div><p className="text-gray-500 mt-3">Cargando...</p></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['ID', 'Producto', 'Cantidad', 'Fecha', 'Responsable', 'Estado', 'Notas'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {batches.map(b => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">#{b.id}</td>
                    <td className="py-3 px-4">
                      <div className="font-medium">{b.product_name}</div>
                      <div className="text-xs text-gray-500">{b.category}</div>
                    </td>
                    <td className="py-3 px-4 font-bold text-orange-600">{b.quantity} uds</td>
                    <td className="py-3 px-4 text-sm">{fmtDate(b.batch_date)}</td>
                    <td className="py-3 px-4 text-sm">{b.employee_name}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[b.status]}`}>{statusLabels[b.status]}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{b.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {batches.length === 0 && <p className="text-center py-8 text-gray-400">No hay lotes registrados</p>}
          </div>
        )}
      </div>
    </div>
  )
}
