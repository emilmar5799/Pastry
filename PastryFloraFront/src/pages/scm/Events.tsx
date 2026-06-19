import { useState, useEffect } from 'react'
import { CalendarDaysIcon, PlusIcon, XMarkIcon, EyeIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as ScmService from '../../services/scm.service'
import type { ScmEvent, EventSummary } from '../../types/Scm'

const prodStatusColors: Record<string, string> = {
  SOLICITADO: 'bg-yellow-100 text-yellow-800', APROBADO: 'bg-blue-100 text-blue-800',
  EN_PRODUCCION: 'bg-blue-100 text-blue-800', TERMINADO: 'bg-green-100 text-green-800',
  DESPACHADO: 'bg-purple-100 text-purple-800', ENTREGADO: 'bg-green-100 text-green-800',
}
const prodStatusLabels: Record<string, string> = {
  SOLICITADO: 'Solicitado', APROBADO: 'Aprobado', EN_PRODUCCION: 'En Producción',
  TERMINADO: 'Terminado', DESPACHADO: 'Despachado', ENTREGADO: 'Entregado',
}
const transStatusColors: Record<string, string> = {
  PENDIENTE: 'bg-gray-100 text-gray-800', PROGRAMADO: 'bg-yellow-100 text-yellow-800',
  EN_CAMINO: 'bg-blue-100 text-blue-800', ENTREGADO: 'bg-green-100 text-green-800',
}
const transStatusLabels: Record<string, string> = {
  PENDIENTE: 'Pendiente', PROGRAMADO: 'Programado', EN_CAMINO: 'En Camino', ENTREGADO: 'Entregado',
}

export default function Events() {
  const [events, setEvents] = useState<ScmEvent[]>([])
  const [summary, setSummary] = useState<EventSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [detailEvent, setDetailEvent] = useState<ScmEvent | null>(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [evRes, sumRes] = await Promise.all([
        ScmService.getEvents(),
        ScmService.getEventSummary()
      ])
      setEvents(evRes.data)
      setSummary(sumRes.data)
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  const handleViewDetail = async (code: string) => {
    try {
      const res = await ScmService.getEventByCode(code)
      setDetailEvent(res.data)
    } catch (e) { console.error(e) }
  }

  const fmtDate = (d: string) => new Date(d).toLocaleDateString('es-BO', { day: '2-digit', month: '2-digit', year: 'numeric' })

  const summaryCards = summary ? [
    { label: 'Total eventos', value: summary.total || 0, color: 'text-gray-800' },
    { label: 'Solicitados', value: summary.solicitados || 0, color: 'text-yellow-600' },
    { label: 'Aprobados', value: summary.aprobados || 0, color: 'text-blue-600' },
    { label: 'En Producción', value: summary.en_produccion || 0, color: 'text-blue-600' },
    { label: 'Despachados', value: summary.despachados || 0, color: 'text-primary' },
    { label: 'Entregados', value: summary.entregados || 0, color: 'text-green-600' },
  ] : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500/10 to-purple-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center shadow-sm">
              <CalendarDaysIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Eventos y Pedidos Especiales</h1>
              <p className="text-gray-600 mt-1">Gestión de bodas, cumpleaños y eventos corporativos</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchData} className="p-3 text-gray-500 hover:text-purple-600 hover:bg-white rounded-xl transition-all shadow-sm">
              <ArrowPathIcon className="w-6 h-6" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-primaryDark text-white rounded-xl font-medium shadow-sm hover:shadow-md transition-all">
              <PlusIcon className="w-5 h-5" /> Nuevo Evento
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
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
        <h2 className="text-xl font-bold text-gray-800 mb-6">Eventos y Pedidos Especiales</h2>

        {loading ? (
          <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Evento', 'Cliente', 'Fecha', 'Lugar', 'Producto Principal', 'Prod.', 'Transporte', 'Responsable', ''].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {events.map(ev => (
                  <tr key={ev.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="text-xs font-semibold text-primary">{ev.code}</div>
                      <div className="text-sm font-medium text-gray-800">{ev.name}</div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{ev.customer_name}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{fmtDate(ev.event_date)}</td>
                    <td className="py-3 px-4 text-xs text-gray-500 max-w-[160px] truncate">{ev.location}</td>
                    <td className="py-3 px-4 text-sm">{ev.main_product_name}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${prodStatusColors[ev.production_status] || 'bg-gray-100 text-gray-600'}`}>
                        {prodStatusLabels[ev.production_status] || ev.production_status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${transStatusColors[ev.transport_status] || 'bg-gray-100 text-gray-600'}`}>
                        {transStatusLabels[ev.transport_status] || ev.transport_status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{ev.responsible_name}</td>
                    <td className="py-3 px-4">
                      <button onClick={() => handleViewDetail(ev.code)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg">
                        <EyeIcon className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {events.length === 0 && <p className="text-center py-8 text-gray-400">No hay eventos registrados</p>}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {detailEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-800">
                Detalle — {detailEvent.name} ({detailEvent.code})
              </h3>
              <button onClick={() => setDetailEvent(null)}><XMarkIcon className="w-5 h-5 text-gray-500" /></button>
            </div>

            {/* Client Info */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-4">
              <div className="text-xs font-semibold text-primary mb-2 uppercase">Información del Cliente</div>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div><span className="text-gray-500 text-xs">Nombre</span><br /><span className="font-medium">{detailEvent.customer_name}</span></div>
                <div><span className="text-gray-500 text-xs">Teléfono</span><br /><span>{detailEvent.customer_phone || '-'}</span></div>
                <div><span className="text-gray-500 text-xs">Correo</span><br /><span>{detailEvent.customer_email || '-'}</span></div>
              </div>
            </div>

            {/* Products */}
            {detailEvent.products && detailEvent.products.length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                <div className="text-xs font-semibold text-green-700 mb-2 uppercase">Productos Solicitados</div>
                {detailEvent.products.map(p => (
                  <div key={p.id} className="border-b border-green-100 pb-2 mb-2 last:border-0 last:mb-0 last:pb-0">
                    <div className="text-sm font-medium">{p.product_name} — {p.quantity} u</div>
                    {p.supply_details && <div className="text-xs text-gray-500">Insumos: {p.supply_details}</div>}
                  </div>
                ))}
              </div>
            )}

            {/* Route & Details */}
            <div className="space-y-3">
              {detailEvent.delivery_route && (
                <div className="bg-blue-50 rounded-xl p-3">
                  <span className="text-xs font-semibold text-blue-700 uppercase">Ruta de Entrega: </span>
                  <span className="text-sm">{detailEvent.delivery_route}</span>
                </div>
              )}
              {detailEvent.assembler && (
                <div className="bg-purple-50 rounded-xl p-3">
                  <span className="text-xs font-semibold text-primary uppercase">Responsable Armado: </span>
                  <span className="text-sm">{detailEvent.assembler}</span>
                </div>
              )}
              {detailEvent.observations && (
                <div className="bg-purple-50 rounded-xl p-3">
                  <span className="text-xs font-semibold text-primary uppercase">Observaciones: </span>
                  <span className="text-sm">{detailEvent.observations}</span>
                </div>
              )}
              {detailEvent.confirmation_status && (
                <div className="bg-yellow-50 rounded-xl p-3">
                  <span className="text-xs font-semibold text-yellow-700 uppercase">Confirmación: </span>
                  <span className="text-sm">{detailEvent.confirmation_status}</span>
                </div>
              )}
            </div>

            <button onClick={() => setDetailEvent(null)}
              className="w-full mt-5 py-2.5 bg-gradient-to-r from-primary to-primaryDark text-white rounded-xl shadow hover:shadow-md">
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
