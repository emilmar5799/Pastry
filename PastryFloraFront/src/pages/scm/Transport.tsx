import { useState, useEffect } from 'react'
import { TruckIcon, PlusIcon, XMarkIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as ScmService from '../../services/scm.service'
import type { Shipment, ShipmentSummary, ShipmentTimelineStep } from '../../types/Scm'

const statusColors: Record<string, string> = {
  PROGRAMADO: 'bg-yellow-100 text-yellow-800', EN_CAMINO: 'bg-blue-100 text-blue-800',
  ENTREGADO: 'bg-green-100 text-green-800', RETRASADO: 'bg-red-100 text-red-800', CANCELADO: 'bg-gray-100 text-gray-800'
}
const statusLabels: Record<string, string> = {
  PROGRAMADO: 'Programado', EN_CAMINO: 'En Camino', ENTREGADO: 'Entregado', RETRASADO: 'Retrasado', CANCELADO: 'Cancelado'
}

const timelineSteps = ['REGISTRADO', 'ASIGNADO', 'EN_CAMINO', 'RECIBIDO', 'CONFIRMADO']
const timelineLabels: Record<string, string> = {
  REGISTRADO: 'Registrado', ASIGNADO: 'Asignado', EN_CAMINO: 'En Camino', RECIBIDO: 'Recibido', CONFIRMADO: 'Confirmado'
}

export default function Transport() {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [summary, setSummary] = useState<ShipmentSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const [selectedCode, setSelectedCode] = useState<string | null>(null)
  const [selectedDetail, setSelectedDetail] = useState<Shipment | null>(null)
  const [showForm, setShowForm] = useState(false)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [shipRes, sumRes] = await Promise.all([
        ScmService.getShipments(filter ? { status: filter } : undefined),
        ScmService.getShipmentSummary()
      ])
      setShipments(shipRes.data)
      setSummary(sumRes.data)
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [filter])

  const handleSelectShipment = async (code: string) => {
    if (selectedCode === code) { setSelectedCode(null); setSelectedDetail(null); return }
    try {
      const res = await ScmService.getShipmentByCode(code)
      setSelectedCode(code)
      setSelectedDetail(res.data)
    } catch (e) { console.error(e) }
  }

  const fmtDate = (d: string) => {
    const date = new Date(d)
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
  }

  const getActiveStep = (timeline?: ShipmentTimelineStep[]) => {
    if (!timeline) return 0
    let last = -1
    for (let i = 0; i < timeline.length; i++) {
      if (timeline[i].completed_at) last = i
    }
    return last
  }

  const summaryCards = summary ? [
    { label: 'Programados', value: summary.programados || 0, color: 'text-yellow-600' },
    { label: 'En Camino', value: summary.en_camino || 0, color: 'text-blue-600' },
    { label: 'Entregados hoy', value: summary.entregados_hoy || 0, color: 'text-green-600' },
    { label: 'Retrasados', value: summary.retrasados || 0, color: 'text-red-600' },
    { label: 'Total mes', value: summary.total_mes || 0, color: 'text-primary' },
  ] : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500/10 to-purple-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center shadow-sm">
              <TruckIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Transporte</h1>
              <p className="text-gray-600 mt-1">Gestión de traslados de productos</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchData} className="p-3 text-gray-500 hover:text-purple-600 hover:bg-white rounded-xl transition-all shadow-sm">
              <ArrowPathIcon className="w-6 h-6" />
            </button>
            <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-primaryDark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all">
              <PlusIcon className="w-5 h-5" /> Nuevo Traslado
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {summaryCards.map(c => (
            <div key={c.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className={`text-2xl font-bold ${c.color}`}>{c.value}</div>
              <div className="text-xs text-gray-500 mt-1">{c.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Lista de Traslados</h2>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option value="">Todos</option>
            <option value="PROGRAMADO">Programados</option>
            <option value="EN_CAMINO">En Camino</option>
            <option value="ENTREGADO">Entregados</option>
            <option value="RETRASADO">Retrasados</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Código', 'Origen', 'Destino', 'Transportista', 'Fecha/Hora', 'Producto', 'Cant.', 'Estado', ''].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {shipments.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleSelectShipment(s.code)}>
                    <td className="py-3 px-4 font-semibold text-primary">{s.code}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{s.origin_branch_name}</td>
                    <td className="py-3 px-4 text-sm font-medium">{s.destination}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{s.carrier_name}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{fmtDate(s.scheduled_date)}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{s.product_name}</td>
                    <td className="py-3 px-4 text-sm font-semibold">{s.quantity}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[s.status]}`}>{statusLabels[s.status]}</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-blue-500 text-xs hover:underline">Ver timeline</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {shipments.length === 0 && <p className="text-center py-8 text-gray-400">No hay traslados registrados</p>}
          </div>
        )}
      </div>

      {/* Timeline Panel */}
      {selectedDetail && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">
              Timeline — {selectedDetail.code}: {selectedDetail.destination}
            </h3>
            <button onClick={() => { setSelectedCode(null); setSelectedDetail(null) }} className="p-1 hover:bg-gray-100 rounded-lg">
              <XMarkIcon className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <div className="flex items-center">
            {timelineSteps.map((step, idx) => {
              const activeStep = getActiveStep(selectedDetail.timeline)
              const done = idx <= activeStep
              const active = idx === activeStep
              return (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                      done ? (active ? 'bg-primary text-white ring-4 ring-primary/20' : 'bg-green-500 text-white') : 'bg-gray-200 text-gray-500'
                    }`}>
                      {idx + 1}
                    </div>
                    <span className={`text-xs mt-2 whitespace-nowrap ${done ? 'font-semibold text-gray-800' : 'text-gray-400'}`}>
                      {timelineLabels[step]}
                    </span>
                  </div>
                  {idx < timelineSteps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 mb-5 ${idx < activeStep ? 'bg-green-500' : 'bg-gray-200'}`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* New Shipment Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-800">Nuevo Traslado</h3>
              <button onClick={() => setShowForm(false)}><XMarkIcon className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Código', placeholder: 'TR-2025-XXX' },
                { label: 'Destino', placeholder: 'Ej: Sucursal Norte' },
                { label: 'Producto', placeholder: 'Nombre del producto' },
                { label: 'Cantidad', placeholder: 'Cantidad', type: 'number' },
                { label: 'Fecha', type: 'date' },
                { label: 'Hora Estimada', type: 'time' },
              ].map(f => (
                <div key={f.label}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                  <input type={f.type || 'text'} placeholder={f.placeholder}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none" />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50">Cancelar</button>
              <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-gradient-to-r from-primary to-primaryDark text-white rounded-xl shadow hover:shadow-md">Registrar Traslado</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
