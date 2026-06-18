import { useState, useEffect } from 'react'
import {
  PresentationChartBarIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon,
  CurrencyDollarIcon, UserGroupIcon, CubeIcon, ExclamationTriangleIcon,
  ArrowPathIcon, BuildingStorefrontIcon, BeakerIcon
} from '@heroicons/react/24/outline'
import * as ManagementService from '../../services/management.service'
import type { ManagementDashboard as DashboardType } from '../../types/Management'

export default function ManagementDashboard() {
  const [data, setData] = useState<DashboardType | null>(null)
  const [loading, setLoading] = useState(true)

  const fetch = async () => {
    setLoading(true)
    try { const r = await ManagementService.getDashboard(); setData(r.data) }
    catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const fmt = (n: number) => new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(n)
  const fmtPct = (n: number) => `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`
  const monthName = (m: string) => { const [y, mo] = m.split('-'); return new Date(Number(y), Number(mo)-1).toLocaleDateString('es-BO', { month: 'short', year: '2-digit' }) }

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
        <p className="text-gray-500 font-medium">Cargando dashboard ejecutivo...</p>
      </div>
    </div>
  )

  if (!data) return <div className="text-center py-12 text-gray-400">Error al cargar datos</div>

  const kpiIcons = [ArrowTrendingUpIcon, ArrowTrendingDownIcon, CurrencyDollarIcon, PresentationChartBarIcon]
  const kpiColors = ['from-emerald-500 to-green-600', 'from-red-500 to-rose-600', 'from-blue-500 to-indigo-600', 'from-violet-500 to-purple-600']
  const kpiBg = ['from-emerald-50 to-green-100 border-emerald-200', 'from-red-50 to-rose-100 border-red-200', 'from-blue-50 to-indigo-100 border-blue-200', 'from-violet-50 to-purple-100 border-violet-200']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center shadow-lg">
              <PresentationChartBarIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Dashboard Gerencial</h1>
              <p className="text-gray-300 mt-1">Toma de decisiones basada en datos</p>
            </div>
          </div>
          <button onClick={fetch} className="p-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all">
            <ArrowPathIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => {
          const Icon = kpiIcons[i] || PresentationChartBarIcon
          return (
            <div key={i} className={`bg-gradient-to-br ${kpiBg[i]} rounded-xl p-5 border`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${kpiColors[i]} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                {kpi.change !== undefined && kpi.change !== 0 && (
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${kpi.change >= 0 ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                    {fmtPct(kpi.change)}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 font-medium">{kpi.label}</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">
                {kpi.label.includes('Margen') ? `${Number(kpi.value).toFixed(1)}%` : fmt(kpi.value)}
              </p>
            </div>
          )
        })}
      </div>

      {/* Alerts */}
      {data.alerts.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ExclamationTriangleIcon className="w-5 h-5 text-amber-500" /> Alertas y Notificaciones
          </h2>
          <div className="space-y-2">
            {data.alerts.map((a, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${a.type === 'danger' ? 'bg-red-50 border border-red-200' : a.type === 'warning' ? 'bg-amber-50 border border-amber-200' : 'bg-blue-50 border border-blue-200'}`}>
                <ExclamationTriangleIcon className={`w-5 h-5 flex-shrink-0 ${a.type === 'danger' ? 'text-red-500' : a.type === 'warning' ? 'text-amber-500' : 'text-blue-500'}`} />
                <span className="text-sm font-medium text-gray-700">{a.message}</span>
                <span className="ml-auto text-xs text-gray-500 bg-white px-2 py-1 rounded">{a.category}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payroll Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><UserGroupIcon className="w-5 h-5 text-blue-500" /> Resumen de Nóminas</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-xl text-center">
              <p className="text-sm text-gray-600">Costo Mensual</p>
              <p className="text-xl font-bold text-blue-700 mt-1">{fmt(data.payroll_summary.total_monthly_cost)}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl text-center">
              <p className="text-sm text-gray-600">Empleados Activos</p>
              <p className="text-xl font-bold text-gray-800 mt-1">{data.payroll_summary.total_employees}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-xl text-center">
              <p className="text-sm text-gray-600">Nóminas Pagadas</p>
              <p className="text-xl font-bold text-green-700 mt-1">{data.payroll_summary.paid_payrolls}</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl text-center">
              <p className="text-sm text-gray-600">Nóminas Pendientes</p>
              <p className="text-xl font-bold text-amber-700 mt-1">{data.payroll_summary.pending_payrolls}</p>
            </div>
          </div>
        </div>

        {/* Supply Costs */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><CubeIcon className="w-5 h-5 text-violet-500" /> Costos de Insumos</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-violet-50 rounded-xl">
              <div><p className="text-sm text-gray-600">Mes Actual</p><p className="text-xl font-bold text-violet-700">{fmt(data.supply_costs.current_month)}</p></div>
              <div className="text-right"><p className="text-sm text-gray-600">Mes Anterior</p><p className="text-xl font-bold text-gray-600">{fmt(data.supply_costs.previous_month)}</p></div>
            </div>
            <div className={`p-3 rounded-lg text-center ${data.supply_costs.change_percentage <= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
              <span className={`font-bold ${data.supply_costs.change_percentage <= 0 ? 'text-green-700' : 'text-red-700'}`}>
                {fmtPct(data.supply_costs.change_percentage)} vs mes anterior
              </span>
            </div>
          </div>

          <h3 className="text-sm font-bold text-gray-700 mt-6 mb-3">Producción del Mes</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-orange-50 rounded-lg text-center">
              <p className="text-xs text-gray-500">Producido</p>
              <p className="font-bold text-orange-700">{data.production_summary.total_produced}</p>
            </div>
            <div className="p-3 bg-indigo-50 rounded-lg text-center">
              <p className="text-xs text-gray-500">Distribuido</p>
              <p className="font-bold text-indigo-700">{data.production_summary.total_distributed}</p>
            </div>
            <div className="p-3 bg-teal-50 rounded-lg text-center">
              <p className="text-xs text-gray-500">Eficiencia</p>
              <p className="font-bold text-teal-700">{data.production_summary.efficiency.toFixed(0)}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Branch Comparison */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><BuildingStorefrontIcon className="w-5 h-5 text-indigo-500" /> Comparativa entre Sucursales</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(data.branch_comparison as any[]).map((b: any, i: number) => (
            <div key={i} className="p-5 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl">
              <h3 className="font-bold text-lg text-indigo-700 mb-3">{b.branch_name}</h3>
              <div className="space-y-2">
                <div className="flex justify-between"><span className="text-sm text-gray-600">Ventas</span><span className="font-bold">{fmt(Number(b.sales))}</span></div>
                <div className="flex justify-between"><span className="text-sm text-gray-600">Inventario</span><span className="font-bold">{b.inventory} uds</span></div>
                <div className="flex justify-between"><span className="text-sm text-gray-600">Distribuciones</span><span className="font-bold">{b.distributions} uds</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Trends */}
      {(data.monthly_trends as any[]).length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><ArrowTrendingUpIcon className="w-5 h-5 text-emerald-500" /> Tendencias Mensuales</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['Mes', 'Ingresos', 'Gastos', 'Utilidad'].map(h => <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {(data.monthly_trends as any[]).map((t: any) => (
                  <tr key={t.month} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{monthName(t.month)}</td>
                    <td className="py-3 px-4 text-green-600 font-bold">{fmt(Number(t.income))}</td>
                    <td className="py-3 px-4 text-red-600 font-bold">{fmt(Number(t.expenses))}</td>
                    <td className={`py-3 px-4 font-bold ${Number(t.profit) >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>{fmt(Number(t.profit))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Supply Usage */}
      {(data.supply_usage as any[]).length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><BeakerIcon className="w-5 h-5 text-amber-500" /> Consumo de Insumos (3 meses)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(data.supply_usage as any[]).map((s: any, i: number) => (
              <div key={i} className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="font-bold text-gray-800">{s.supply_name}</p>
                <div className="flex justify-between mt-2">
                  <div><p className="text-xs text-gray-500">Total Usado</p><p className="font-bold text-amber-700">{Number(s.quantity_used).toFixed(1)} {s.unit}</p></div>
                  <div className="text-right"><p className="text-xs text-gray-500">Promedio/Mes</p><p className="font-bold text-gray-600">{Number(s.avg_monthly).toFixed(1)} {s.unit}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
