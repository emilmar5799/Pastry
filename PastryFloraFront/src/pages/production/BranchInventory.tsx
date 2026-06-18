import { useState, useEffect } from 'react'
import { ArchiveBoxIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import * as ProductionService from '../../services/production.service'
import type { BranchInventory } from '../../types/Production'

export default function BranchInventoryPage() {
  const [inventory, setInventory] = useState<BranchInventory[]>([])
  const [loading, setLoading] = useState(true)
  const [branchFilter, setBranchFilter] = useState<string>('')

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await ProductionService.getBranchInventory(branchFilter ? Number(branchFilter) : undefined)
      setInventory(res.data)
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [branchFilter])

  const grouped = inventory.reduce((acc, item) => {
    const key = item.branch_name || 'Sin sucursal'
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {} as Record<string, BranchInventory[]>)

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-500/10 to-emerald-500/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
              <ArchiveBoxIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Inventario por Sucursal</h1>
              <p className="text-gray-600 mt-1">Stock de productos terminados en cada sucursal</p>
            </div>
          </div>
          <button onClick={fetch} className="p-3 text-gray-500 hover:text-teal-600 hover:bg-white rounded-xl transition-all shadow-sm">
            <ArrowPathIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>
      ) : (
        Object.entries(grouped).map(([branch, items]) => (
          <div key={branch} className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
              {branch}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {items.map(item => (
                <div key={item.id} className={`p-4 rounded-xl border-2 transition-all ${item.quantity < 5 ? 'border-red-200 bg-red-50' : item.quantity < 10 ? 'border-amber-200 bg-amber-50' : 'border-gray-200 bg-gray-50'}`}>
                  <p className="font-medium text-gray-800">{item.product_name}</p>
                  <p className={`text-2xl font-bold mt-2 ${item.quantity < 5 ? 'text-red-600' : item.quantity < 10 ? 'text-amber-600' : 'text-teal-600'}`}>
                    {item.quantity} <span className="text-sm font-normal text-gray-500">unidades</span>
                  </p>
                  {item.quantity < 5 && <p className="text-xs text-red-500 mt-1 font-medium">⚠️ Stock bajo</p>}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
      {!loading && Object.keys(grouped).length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-8 text-center text-gray-400">No hay inventario registrado</div>
      )}
    </div>
  )
}
