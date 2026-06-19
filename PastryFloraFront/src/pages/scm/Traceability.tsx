import { useState } from 'react'
import { MagnifyingGlassIcon, ChevronDownIcon, ChevronUpIcon, FingerPrintIcon } from '@heroicons/react/24/outline'
import * as ScmService from '../../services/scm.service'
import type { TraceLot, TraceStep } from '../../types/Scm'

const stepStatusColors: Record<string, string> = {
  COMPLETADO: 'bg-green-100 text-green-800', EN_PROCESO: 'bg-blue-100 text-blue-800', PENDIENTE: 'bg-gray-100 text-gray-500',
}
const stepStatusLabels: Record<string, string> = {
  COMPLETADO: 'Completado', EN_PROCESO: 'En Proceso', PENDIENTE: 'Pendiente',
}
const overallStatusColors: Record<string, string> = {
  EN_PROCESO: 'bg-blue-100 text-blue-700', EN_TRANSITO: 'bg-blue-100 text-blue-700',
  ENTREGADO: 'bg-green-100 text-green-700', COMPLETADO: 'bg-green-100 text-green-700',
}
const overallStatusLabels: Record<string, string> = {
  EN_PROCESO: 'En Proceso', EN_TRANSITO: 'En Tránsito', ENTREGADO: 'Entregado', COMPLETADO: 'Completado',
}

export default function Traceability() {
  const [lotCode, setLotCode] = useState('')
  const [eventCode, setEventCode] = useState('')
  const [shipmentCode, setShipmentCode] = useState('')
  const [result, setResult] = useState<TraceLot | null>(null)
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState<number | null>(null)
  const [error, setError] = useState('')

  const handleSearch = async () => {
    const lot = lotCode.trim()
    const ev = eventCode.trim()
    const sh = shipmentCode.trim()
    if (!lot && !ev && !sh) return
    setLoading(true); setError(''); setResult(null); setSearched(false)
    try {
      if (lot) {
        const res = await ScmService.getTraceLotByCode(lot)
        setResult(res.data)
      } else {
        const res = await ScmService.searchTraceLots({ event_code: ev || undefined, shipment_code: sh || undefined })
        if (res.data.length > 0) {
          const detail = await ScmService.getTraceLotByCode(res.data[0].code)
          setResult(detail.data)
        } else {
          setError('No se encontraron resultados')
        }
      }
      setSearched(true)
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || 'No se encontró el lote')
      setSearched(true)
    } finally { setLoading(false) }
  }

  const getStepCircleClass = (step: TraceStep) => {
    if (step.status === 'COMPLETADO') return 'bg-green-500 text-white'
    if (step.status === 'EN_PROCESO') return 'bg-blue-500 text-white'
    return 'bg-gray-200 text-gray-400'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500/10 to-purple-500/5 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center shadow-sm">
            <FingerPrintIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Trazabilidad</h1>
            <p className="text-gray-600 mt-1">Seguimiento completo de lotes: desde insumos hasta entrega</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Buscar Trazabilidad</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Código de Lote</label>
            <input value={lotCode} onChange={e => setLotCode(e.target.value)} placeholder="Ej: L-2025-035"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-300 focus:border-purple-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Código de Evento</label>
            <input value={eventCode} onChange={e => setEventCode(e.target.value)} placeholder="Ej: EV-2025-010"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-300 focus:border-purple-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Código de Traslado</label>
            <input value={shipmentCode} onChange={e => setShipmentCode(e.target.value)} placeholder="Ej: TR-2025-034"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-300 focus:border-purple-500 outline-none" />
          </div>
        </div>
        <button onClick={handleSearch} disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primaryDark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all disabled:opacity-50">
          <MagnifyingGlassIcon className="w-4 h-4" /> {loading ? 'Buscando...' : 'Rastrear'}
        </button>
      </div>

      {/* Error */}
      {searched && error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">{error}</div>
      )}

      {/* Result Header */}
      {result && (
        <>
          <div className="bg-gradient-to-r from-purple-50 to-purple-50 border border-purple-200 rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-semibold text-primary uppercase">Resultado de Búsqueda</div>
                <div className="text-xl font-bold text-gray-800 mt-1">
                  Lote {result.code} — {result.product_name}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {result.event_code && `Evento ${result.event_code}`}
                  {result.event_code && result.shipment_code && ' · '}
                  {result.shipment_code && `Traslado ${result.shipment_code}`}
                </div>
              </div>
              <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${overallStatusColors[result.overall_status] || 'bg-gray-100 text-gray-600'}`}>
                {overallStatusLabels[result.overall_status] || result.overall_status}
              </span>
            </div>
          </div>

          {/* Timeline Steps */}
          {result.steps && result.steps.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800">Línea de Trazabilidad Completa</h3>
              </div>
              <div className="p-4 space-y-2">
                {result.steps.map((step, idx) => {
                  const isOpen = expanded === idx
                  return (
                    <div key={step.id}>
                      <button onClick={() => setExpanded(isOpen ? null : idx)}
                        className="w-full flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-purple-50 text-left border border-gray-100">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${getStepCircleClass(step)}`}>
                          {idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-gray-800">{step.step_name}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${stepStatusColors[step.status]}`}>
                              {stepStatusLabels[step.status]}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                            <span>{step.step_date || '—'}</span>
                            <span>{step.responsible || '—'}</span>
                            <span className="truncate">{step.location || '—'}</span>
                          </div>
                        </div>
                        {isOpen
                          ? <ChevronUpIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          : <ChevronDownIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        }
                      </button>
                      {isOpen && step.observation && (
                        <div className="ml-12 mt-1 bg-purple-50 border border-purple-100 rounded-xl p-3">
                          <span className="text-xs font-semibold text-primary">Observación: </span>
                          <span className="text-sm text-gray-700">{step.observation}</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
