import { useState, useEffect } from 'react'
import { BanknotesIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline'
import * as FinanceService from '../../services/finance.service'
import type { FinancialSummary, CashFlow } from '../../types/Finance'

export default function FinanceDashboard() {
  const [summary, setSummary] = useState<FinancialSummary | null>(null)
  const [cashFlow, setCashFlow] = useState<CashFlow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const [sRes, cfRes] = await Promise.all([FinanceService.getFinancialSummary(), FinanceService.getCashFlow(6)])
        setSummary(sRes.data); setCashFlow(cfRes.data)
      } catch (e) { console.error(e) } finally { setLoading(false) }
    }
    fetch()
  }, [])

  const fmt = (n: number) => new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(n)
  const monthName = (m: string) => { const [y, mo] = m.split('-'); return new Date(Number(y), Number(mo)-1).toLocaleDateString('es-BO', { month: 'short', year: '2-digit' }) }

  if (loading) return <div className="bg-white rounded-xl shadow-lg p-8 text-center"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div></div>

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/5 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-sm">
            <BanknotesIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Panel Financiero</h1>
            <p className="text-gray-600 mt-1">Resumen de ingresos, gastos y utilidades</p>
          </div>
        </div>
      </div>

      {summary && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
              <div className="flex items-center gap-2 mb-2"><ArrowTrendingUpIcon className="w-5 h-5 text-green-600" /><span className="text-sm text-green-700 font-medium">Ingresos Totales</span></div>
              <p className="text-3xl font-bold text-gray-800">{fmt(summary.total_income)}</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
              <div className="flex items-center gap-2 mb-2"><ArrowTrendingDownIcon className="w-5 h-5 text-red-600" /><span className="text-sm text-red-700 font-medium">Gastos Totales</span></div>
              <p className="text-3xl font-bold text-gray-800">{fmt(summary.total_expenses)}</p>
            </div>
            <div className={`bg-gradient-to-br ${summary.net_profit >= 0 ? 'from-blue-50 to-blue-100 border-blue-200' : 'from-orange-50 to-orange-100 border-orange-200'} rounded-xl p-6 border`}>
              <div className="flex items-center gap-2 mb-2"><BanknotesIcon className={`w-5 h-5 ${summary.net_profit >= 0 ? 'text-blue-600' : 'text-orange-600'}`} /><span className={`text-sm font-medium ${summary.net_profit >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>Utilidad Neta</span></div>
              <p className="text-3xl font-bold text-gray-800">{fmt(summary.net_profit)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Ingresos por Categoría</h2>
              <div className="space-y-3">
                {summary.income_by_category.map((c, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium text-gray-700">{c.category}</span>
                    <span className="font-bold text-green-700">{fmt(Number(c.amount))}</span>
                  </div>
                ))}
                {summary.income_by_category.length === 0 && <p className="text-gray-400 text-center py-4">Sin datos</p>}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Gastos por Categoría</h2>
              <div className="space-y-3">
                {summary.expense_by_category.map((c, i) => {
                  const pct = summary.total_expenses > 0 ? (Number(c.amount) / summary.total_expenses * 100) : 0
                  return (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-gray-700">{c.category}</span>
                        <span className="font-bold text-red-700">{fmt(Number(c.amount))} <span className="text-xs text-gray-500">({pct.toFixed(1)}%)</span></span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-red-400 h-2 rounded-full" style={{width: `${pct}%`}}></div></div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {cashFlow.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Flujo de Caja (6 meses)</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Mes', 'Ingresos', 'Gastos', 'Neto'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {cashFlow.map(cf => (
                  <tr key={cf.month} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{monthName(cf.month)}</td>
                    <td className="py-3 px-4 text-green-600 font-bold">{fmt(Number(cf.income))}</td>
                    <td className="py-3 px-4 text-red-600 font-bold">{fmt(Number(cf.expenses))}</td>
                    <td className={`py-3 px-4 font-bold ${Number(cf.net) >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>{fmt(Number(cf.net))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
