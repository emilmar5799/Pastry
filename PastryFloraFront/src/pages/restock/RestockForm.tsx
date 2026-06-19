import { useEffect, useState } from 'react'
import type { RestockItem } from '../../types/Restock'
import { create, update } from '../../services/restock.service'
import ProductService from '../../services/product.service'
import SupplyService from '../../services/supply.service'

interface Props {
  item: RestockItem | null
  onSuccess: () => void
  onCancel: () => void
}

interface DropdownOption {
  label: string
  type: 'Producto' | 'Insumo'
}

export default function RestockForm({ item, onSuccess, onCancel }: Props) {
  const [form, setForm] = useState({
    code: '',
    item_name: '',
    type: 'Producto',
    location: '',
    current_stock: '',
    min_stock: '',
    suggested_qty: '',
    responsible: '',
    status: 'Pendiente',
    date: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [options, setOptions] = useState<DropdownOption[]>([])
  const [loadingOptions, setLoadingOptions] = useState(true)

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [products, supplies] = await Promise.all([
          ProductService.getAll(),
          SupplyService.getAll(),
        ])
        const mapped: DropdownOption[] = [
          ...products.map(p => ({ label: p.name, type: 'Producto' as const })),
          ...supplies.map(s => ({ label: s.name, type: 'Insumo' as const })),
        ]
        setOptions(mapped)
      } catch {
        setError('Error al cargar productos/insumos')
      } finally {
        setLoadingOptions(false)
      }
    }
    loadOptions()
  }, [])

  useEffect(() => {
    if (item) {
      setForm({
        code: item.code || '',
        item_name: item.item_name,
        type: (item as any).type || 'Producto',
        location: item.location || '',
        current_stock: String(item.current_stock),
        min_stock: String(item.min_stock),
        suggested_qty: item.suggested_qty ? String(item.suggested_qty) : '',
        responsible: item.responsible || '',
        status: item.status,
        date: item.date || '',
      })
    } else {
      setForm({ code: '', item_name: '', type: 'Producto', location: '', current_stock: '', min_stock: '', suggested_qty: '', responsible: '', status: 'Pendiente', date: '' })
    }
  }, [item])

  const handleItemSelect = (label: string) => {
    const match = options.find(o => o.label === label)
    setForm(prev => ({
      ...prev,
      item_name: label,
      type: match?.type || prev.type,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const payload: any = {
        code: form.code || undefined,
        item_name: form.item_name,
        type: form.type,
        location: form.location || undefined,
        current_stock: parseFloat(form.current_stock) || 0,
        min_stock: parseFloat(form.min_stock) || 0,
        suggested_qty: form.suggested_qty ? parseFloat(form.suggested_qty) : undefined,
        responsible: form.responsible || undefined,
        status: form.status,
        date: form.date || undefined,
      }

      if (item) {
        await update(item.id, payload)
      } else {
        await create(payload)
      }

      onSuccess()
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al guardar'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-800">
          {item ? 'Editar Reabastecimiento' : 'Nuevo Reabastecimiento'}
        </h3>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Código</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.code}
            onChange={e => setForm({ ...form, code: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Producto / Insumo *</label>
          {loadingOptions ? (
            <div className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-400">Cargando...</div>
          ) : (
            <select
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
              value={form.item_name}
              onChange={e => handleItemSelect(e.target.value)}
              required
              disabled={loading}
            >
              <option value="">-- Seleccionar --</option>
              {options.map(o => (
                <option key={`${o.type}-${o.label}`} value={o.label}>{o.label} ({o.type})</option>
              ))}
            </select>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
            value={form.type}
            disabled
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.location}
            onChange={e => setForm({ ...form, location: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock Actual *</label>
          <input
            type="number"
            step="0.01"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.current_stock}
            onChange={e => setForm({ ...form, current_stock: e.target.value })}
            required
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock Mínimo *</label>
          <input
            type="number"
            step="0.01"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.min_stock}
            onChange={e => setForm({ ...form, min_stock: e.target.value })}
            required
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sugerido</label>
          <input
            type="number"
            step="0.01"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.suggested_qty}
            onChange={e => setForm({ ...form, suggested_qty: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Responsable</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.responsible}
            onChange={e => setForm({ ...form, responsible: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
            disabled={loading}
          >
            <option value="Pendiente">Pendiente</option>
            <option value="En Proceso">En Proceso</option>
            <option value="Completado">Completado</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
          <input
            type="date"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            disabled={loading}
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-primary to-primaryDark text-white font-medium py-2.5 px-4 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
          disabled={loading || loadingOptions}
        >
          {loading ? 'Guardando...' : item ? 'Actualizar' : 'Crear'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
