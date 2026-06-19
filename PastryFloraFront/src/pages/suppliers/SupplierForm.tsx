import { useEffect, useState } from 'react'
import type { Supplier } from '../../types/Supplier'
import { create, update } from '../../services/supplier.service'
import ProductService from '../../services/product.service'
import SupplyService from '../../services/supply.service'

interface Props {
  supplier: Supplier | null
  onSuccess: () => void
  onCancel: () => void
}

export default function SupplierForm({ supplier, onSuccess, onCancel }: Props) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    main_supply: '',
    status: 'Activo',
    last_purchase: '',
    rating: '',
    compliance: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [supplyOptions, setSupplyOptions] = useState<string[]>([])
  const [loadingOptions, setLoadingOptions] = useState(true)

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [products, supplies] = await Promise.all([
          ProductService.getAll(),
          SupplyService.getAll(),
        ])
        const labels = [
          ...products.map(p => `Producto: ${p.name}`),
          ...supplies.map(s => `Insumo: ${s.name}`),
        ]
        setSupplyOptions(labels)
      } catch {
        setError('Error al cargar productos/insumos')
      } finally {
        setLoadingOptions(false)
      }
    }
    loadOptions()
  }, [])

  useEffect(() => {
    if (supplier) {
      setForm({
        name: supplier.name,
        phone: supplier.phone || '',
        email: supplier.email || '',
        main_supply: supplier.main_supply || '',
        status: supplier.status,
        last_purchase: supplier.last_purchase || '',
        rating: supplier.rating ? String(supplier.rating) : '',
        compliance: supplier.compliance ? String(supplier.compliance) : '',
      })
    } else {
      setForm({ name: '', phone: '', email: '', main_supply: '', status: 'Activo', last_purchase: '', rating: '', compliance: '' })
    }
  }, [supplier])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const payload: any = {
        name: form.name,
        phone: form.phone || undefined,
        email: form.email || undefined,
        main_supply: form.main_supply || undefined,
        status: form.status,
        last_purchase: form.last_purchase || undefined,
        rating: form.rating ? parseFloat(form.rating) : undefined,
        compliance: form.compliance ? parseFloat(form.compliance) : undefined,
      }

      if (supplier) {
        await update(supplier.id, payload)
      } else {
        await create(payload)
      }

      onSuccess()
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al guardar el proveedor'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-800">
          {supplier ? 'Editar Proveedor' : 'Nuevo Proveedor'}
        </h3>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Correo</label>
          <input
            type="email"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Insumo Principal</label>
          {loadingOptions ? (
            <div className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-400">Cargando...</div>
          ) : (
            <select
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
              value={form.main_supply}
              onChange={e => setForm({ ...form, main_supply: e.target.value })}
              disabled={loading}
            >
              <option value="">-- Seleccionar --</option>
              {supplyOptions.map(label => (
                <option key={label} value={label}>{label}</option>
              ))}
            </select>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
            disabled={loading}
          >
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Última Compra</label>
          <input
            type="date"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.last_purchase}
            onChange={e => setForm({ ...form, last_purchase: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Calificación (1-5)</label>
          <input
            type="number"
            step="0.1"
            min="1"
            max="5"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.rating}
            onChange={e => setForm({ ...form, rating: e.target.value })}
            disabled={loading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cumplimiento (%)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="100"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={form.compliance}
            onChange={e => setForm({ ...form, compliance: e.target.value })}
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
          {loading ? 'Guardando...' : supplier ? 'Actualizar Proveedor' : 'Crear Proveedor'}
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
