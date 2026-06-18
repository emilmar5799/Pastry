import { useState, useEffect } from 'react'
import { ListBulletIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as FinanceService from '../../services/finance.service'
import type { FinancialTransaction } from '../../types/Finance'

export default function Transactions() {
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [typeFilter, setTypeFilter] = useState('')

  const fetch = async () => {
    setLoading(true)
    try { const r = await FinanceService.getTransactions(typeFilter ? { type: typeFilter } : undefined); setTransactions(r.data) }
    catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [typeFilter])

  const fmt = (n: number) => new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(n)
  const fmtDate = (d: string) => new Date(d).toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-cyan-500/10 to-sky-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-sky-600 rounded-xl flex items-center justify-center shadow-sm">
              <ListBulletIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Transacciones</h1>
              <p className="text-gray-600 mt-1">Registro de ingresos y gastos</p>
            </div>
          </div>
          <button onClick={fetch} className="p-3 text-gray-500 hover:text-cyan-600 hover:bg-white rounded-xl transition-all shadow-sm"><ArrowPathIcon className="w-6 h-6" /></button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Todas las Transacciones</h2>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option value="">Todos</option>
            <option value="INCOME">Ingresos</option>
            <option value="EXPENSE">Gastos</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto', 'Registrado por'].map(h => <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {transactions.map(t => (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm">{fmtDate(t.transaction_date)}</td>
                    <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${t.type === 'INCOME' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{t.type === 'INCOME' ? 'Ingreso' : 'Gasto'}</span></td>
                    <td className="py-3 px-4 text-sm font-medium">{t.category}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{t.description}</td>
                    <td className={`py-3 px-4 font-bold ${t.type === 'INCOME' ? 'text-green-600' : 'text-red-600'}`}>{t.type === 'INCOME' ? '+' : '-'}{fmt(Number(t.amount))}</td>
                    <td className="py-3 px-4 text-sm">{t.registered_by_name || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {transactions.length === 0 && <p className="text-center py-8 text-gray-400">No hay transacciones</p>}
          </div>
        )}
      </div>
    </div>
  )
}
