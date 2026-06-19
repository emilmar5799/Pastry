import { useEffect, useState } from 'react'
import type { InventoryItem } from '../../types/Inventory'
import { create, update } from '../../services/inventory.service'
import ProductService from '../../services/product.service'
import SupplyService from '../../services/supply.service'

interface Props {
  item: InventoryItem | null
  onSuccess: () => void
  onCancel: () => void
}

interface DropdownOption {
  label: string
  category: string
  unit: string
}

export default function InventoryForm({ item, onSuccess, onCancel }: Props) {
  const [form, setForm] = useState({
    product_name: '',
    category: '',
    location: '',
    current_stock: '',
    min_stock: '',
    unit: '',
    lot: '',
    expiration_date: '',
    status: 'Disponible',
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
          ...products.map(p => ({ label: `Producto: ${p.name}`, category: p.category || '', unit: '' })),
          ...supplies.map(s => ({ label: `Insumo: ${s.name}`, category: 'Insumo', unit: s.unit })),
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
        product_name: item.product_name,
        category: item.category || '',
        location: item.location || '',
        current_stock: String(item.current_stock),
        min_stock: String(item.min_stock),
        unit: item.unit || '',
        lot: item.lot || '',
        expiration_date: item.expiration_date || '',
        status: item.status,
      })
    } else {
      setForm({ product_name: '', category: '', location: '', current_stock: '', min_stock: '', unit: '', lot: '', expiration_date: '', status: 'Disponible' })
    }
  }, [item])

  const handleSelectChange = (label: string) => {
    const match = options.find(o => o.label === label)
    setForm(prev => ({
      ...prev,
      product_name: label,
      category: match?.category || prev.category,
      unit: match?.unit || prev.unit,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const payload: any = {
        product_name: form.product_name,
        category: form.category || undefined,
        location: form.location || undefined,
        current_stock: parseFloat(form.current_stock) || 0,
        min_stock: parseFloat(form.min_stock) || 0,
        unit: form.unit || undefined,
        lot: form.lot || undefined,
        expiration_date: form.expiration_date || undefined,
        status: form.status,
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
        <h3 className="text-lg font-bold text-gray-800">{item ? 'Editar Producto' : 'Nuevo Producto'}</h3>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Producto / Insumo *</label>
          {loadingOptions ? (
            <div className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-400">Cargando...</div>
          ) : (
            <select
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
              value={form.product_name}
              onChange={e => handleSelectChange(e.target.value)}
              required
              disabled={loading}
            >
              <option value="">-- Seleccionar --</option>
              {options.map(o => (
                <option key={o.label} value={o.label}>{o.label}</option>
              ))}
            </select>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
          <input type="text" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
          <input type="text" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock Actual *</label>
          <input type="number" step="0.01" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.current_stock} onChange={e => setForm({ ...form, current_stock: e.target.value })} required disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock Mínimo *</label>
          <input type="number" step="0.01" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.min_stock} onChange={e => setForm({ ...form, min_stock: e.target.value })} required disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Unidad</label>
          <input type="text" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })} placeholder="kg, L, unid, etc." disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lote</label>
          <input type="text" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.lot} onChange={e => setForm({ ...form, lot: e.target.value })} disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Vencimiento</label>
          <input type="date" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={form.expiration_date} onChange={e => setForm({ ...form, expiration_date: e.target.value })} disabled={loading} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} disabled={loading}>
            <option value="Disponible">Disponible</option>
            <option value="Agotado">Agotado</option>
            <option value="Por Vencer">Por Vencer</option>
            <option value="Vencido">Vencido</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 bg-gradient-to-r from-primary to-primaryDark text-white font-medium py-2.5 px-4 rounded-lg hover:shadow-lg transition-all disabled:opacity-50" disabled={loading || loadingOptions}>
          {loading ? 'Guardando...' : item ? 'Actualizar' : 'Crear'}
        </button>
        <button type="button" onClick={onCancel} className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors" disabled={loading}>Cancelar</button>
      </div>
    </form>
  )
}
