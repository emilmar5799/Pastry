import { useState, useEffect } from 'react'
import type { RestockItem } from '../../types/Restock'
import * as RestockService from '../../services/restock.service'
import { useModal } from '../../hooks/useModal'
import Modal, { ModalButtons } from '../../components/ui/Modal'
import RestockForm from './RestockForm'
import {
  ArrowPathIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  ClipboardDocumentListIcon,
  PlusIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

export default function Restock() {
  const [items, setItems] = useState<RestockItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<RestockItem | null>(null)

  const { modalConfig, isModalOpen, isLoading, showModal, hideModal, handleConfirm } = useModal()

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await RestockService.getAll()
      setItems(data)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al cargar'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleDelete = (id: number, name: string) => {
    showModal({
      title: 'Eliminar',
      message: `¿Eliminar "${name}"?`,
      type: 'warning',
      confirmText: 'Eliminar',
      showCancel: true,
      onConfirm: async () => {
        try {
          await RestockService.remove(id)
          showModal({ title: 'Eliminado', message: 'Ítem eliminado correctamente.', type: 'success', confirmText: 'Aceptar', showCancel: false, onConfirm: load })
        } catch {
          showModal({ title: 'Error', message: 'Error al eliminar', type: 'danger', confirmText: 'Aceptar', showCancel: false })
        }
      }
    })
  }

  const getStatusColor = (s: string) => {
    const map: Record<string, string> = {
      'Pendiente': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      'En Proceso': 'bg-blue-100 text-blue-800 border border-blue-200',
      'Completado': 'bg-green-100 text-green-800 border border-green-200',
      'Cancelado': 'bg-red-100 text-red-800 border border-red-200',
    }
    return map[s] || 'bg-gray-100 text-gray-800 border border-gray-200'
  }

  const stats = {
    total: items.length,
    pendiente: items.filter(i => i.status === 'Pendiente').length,
    proceso: items.filter(i => i.status === 'En Proceso').length,
    completado: items.filter(i => i.status === 'Completado').length,
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando reabastecimientos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-2xl mx-auto mt-8">
        <div className="flex items-start gap-4">
          <ExclamationTriangleIcon className="w-6 h-6 text-red-500 mt-0.5" />
          <div>
            <h3 className="font-bold text-red-800 mb-2">Error</h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button onClick={load} className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-lg font-medium transition-colors">Reintentar</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Modal isOpen={isModalOpen} onClose={hideModal} title={modalConfig?.title || ''} type={modalConfig?.type || 'info'} maxWidth="md">
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">{modalConfig?.message}</p>
          <ModalButtons onConfirm={modalConfig?.onConfirm ? handleConfirm : undefined} onCancel={modalConfig?.showCancel ? hideModal : undefined} confirmText={modalConfig?.confirmText} confirmType={modalConfig?.type === 'danger' ? 'danger' : 'primary'} loading={isLoading} showCancel={modalConfig?.showCancel} />
        </div>
      </Modal>

      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center"><ClipboardDocumentListIcon className="w-8 h-8 text-white" /></div>
            <div><h1 className="text-3xl font-bold text-gray-800">Reabastecimiento</h1><p className="text-gray-600 mt-1">Control de inventario y reposición de insumos</p></div>
          </div>
          <button onClick={load} className="p-3 text-gray-600 hover:text-primary hover:bg-white rounded-xl transition-all" title="Refrescar"><ArrowPathIcon className="w-6 h-6" /></button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-primary">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500 font-medium">Total</p><p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p></div>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center"><ClipboardDocumentListIcon className="w-6 h-6 text-primary" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-yellow-400">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500 font-medium">Pendientes</p><p className="text-3xl font-bold text-gray-800 mt-1">{stats.pendiente}</p></div>
            <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center"><ClockIcon className="w-6 h-6 text-yellow-500" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-blue-400">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500 font-medium">En Proceso</p><p className="text-3xl font-bold text-gray-800 mt-1">{stats.proceso}</p></div>
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center"><ArrowPathIcon className="w-6 h-6 text-blue-500" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-green-400">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500 font-medium">Completados</p><p className="text-3xl font-bold text-gray-800 mt-1">{stats.completado}</p></div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center"><CheckCircleIcon className="w-6 h-6 text-green-500" /></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white flex justify-between items-center">
          <div><h2 className="text-xl font-bold text-gray-800">Lista de Reabastecimiento</h2><p className="text-sm text-gray-600 mt-1">{items.length} ítem(es)</p></div>
          <button onClick={() => { setEditing(null); setShowForm(true) }} className="bg-gradient-to-r from-primary to-primaryDark text-white font-medium py-2.5 px-4 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"><PlusIcon className="w-5 h-5" /> <span>Nuevo</span></button>
        </div>

        {showForm && (
          <div className="p-6 border-b">
            <RestockForm item={editing} onSuccess={() => { setShowForm(false); setEditing(null); load() }} onCancel={() => { setShowForm(false); setEditing(null) }} />
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Código</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto / Insumo</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Actual</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Mínimo</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sugerido</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responsable</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 px-4 text-center text-gray-500">
                    <ClipboardDocumentListIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-400 text-lg font-medium">No hay ítems de reabastecimiento</p>
                    <p className="text-gray-500 text-sm mt-2">Haz clic en "Nuevo" para agregar uno</p>
                  </td>
                </tr>
              ) : (
                items.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4"><span className="font-mono text-sm font-medium text-gray-700">{item.code || '—'}</span></td>
                    <td className="py-4 px-4"><p className="font-semibold text-gray-900">{item.item_name}</p></td>
                    <td className="py-4 px-4 text-sm text-gray-700">{item.location || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold text-sm ${Number(item.current_stock) <= Number(item.min_stock) ? 'text-red-600' : 'text-green-600'}`}>{Number(item.current_stock).toFixed(2)}</span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">{Number(item.min_stock).toFixed(2)}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">{item.suggested_qty ? Number(item.suggested_qty).toFixed(2) : <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">{item.responsible || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(item.status)}`}>{item.status}</span></td>
                    <td className="py-4 px-4 text-sm text-gray-700">{item.date ? new Date(item.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }) : <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-1.5">
                        <button onClick={() => { setEditing(item); setShowForm(true) }} className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl transition-all" title="Editar"><PencilIcon className="w-5 h-5" /></button>
                        <button onClick={() => handleDelete(item.id, item.item_name)} className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all" title="Eliminar"><TrashIcon className="w-5 h-5" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
