import { useState, useEffect } from 'react'
import { ShoppingCartIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as FinanceService from '../../services/finance.service'
import type { SupplyPurchase } from '../../types/Finance'

export default function SupplyPurchases() {
  const [purchases, setPurchases] = useState<SupplyPurchase[]>([])
  const [loading, setLoading] = useState(true)

  const fetch = async () => {
    setLoading(true)
    try { const r = await FinanceService.getSupplyPurchases(); setPurchases(r.data) }
    catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const fmt = (n: number) => new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(n)
  const fmtDate = (d: string) => new Date(d).toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })

  const totalCompras = purchases.reduce((s, p) => s + Number(p.total_amount), 0)

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-violet-500/10 to-purple-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-sm">
              <ShoppingCartIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Compras de Insumos</h1>
              <p className="text-gray-600 mt-1">Registro de compras de materia prima</p>
            </div>
          </div>
          <button onClick={fetch} className="p-3 text-gray-500 hover:text-violet-600 hover:bg-white rounded-xl transition-all shadow-sm">
            <ArrowPathIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 border border-violet-200">
        <p className="text-sm text-violet-700 font-medium">Total en Compras</p>
        <p className="text-3xl font-bold text-gray-800 mt-1">{fmt(totalCompras)}</p>
        <p className="text-sm text-gray-500 mt-1">{purchases.length} compras registradas</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        {loading ? (
          <div className="text-center py-8"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['ID', 'Proveedor', 'Fecha', 'Total', 'Método de Pago', 'Registrado por', 'Notas'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {purchases.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">#{p.id}</td>
                    <td className="py-3 px-4 font-medium text-violet-700">{p.supplier_name}</td>
                    <td className="py-3 px-4 text-sm">{fmtDate(p.purchase_date)}</td>
                    <td className="py-3 px-4 font-bold text-gray-800">{fmt(Number(p.total_amount))}</td>
                    <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${p.payment_method === 'CASH' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{p.payment_method === 'CASH' ? 'Efectivo' : 'Transferencia'}</span></td>
                    <td className="py-3 px-4 text-sm">{p.registered_by_name}</td>
                    <td className="py-3 px-4 text-sm text-gray-500">{p.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {purchases.length === 0 && <p className="text-center py-8 text-gray-400">No hay compras registradas</p>}
          </div>
        )}
      </div>
    </div>
  )
}
