import { useState, useEffect } from 'react'
import type { InventoryItem, InventoryMovement } from '../../types/Inventory'
import * as InventoryService from '../../services/inventory.service'
import { useModal } from '../../hooks/useModal'
import Modal, { ModalButtons } from '../../components/ui/Modal'
import InventoryForm from './InventoryForm'
import {
  ArrowPathIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  ArchiveBoxIcon,
  PlusIcon,
  ArrowRightOnRectangleIcon,
  ArrowLeftOnRectangleIcon,
  ArrowUpTrayIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [movements, setMovements] = useState<InventoryMovement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<InventoryItem | null>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [historyItem, setHistoryItem] = useState<{ id: number; name: string } | null>(null)

  // Action modal state
  const [actionItem, setActionItem] = useState<InventoryItem | null>(null)
  const [actionType, setActionType] = useState<'ENTRADA' | 'SALIDA' | 'TRANSFERENCIA' | null>(null)
  const [actionQty, setActionQty] = useState('')
  const [actionTo, setActionTo] = useState('')
  const [actionNotes, setActionNotes] = useState('')
  const [actionLoading, setActionLoading] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const { modalConfig, isModalOpen, isLoading, showModal, hideModal, handleConfirm } = useModal()

  const loadItems = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await InventoryService.getAll()
      setItems(data)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al cargar inventario'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadItems() }, [])

  const openAction = (item: InventoryItem, type: 'ENTRADA' | 'SALIDA' | 'TRANSFERENCIA') => {
    setActionItem(item)
    setActionType(type)
    setActionQty('')
    setActionTo('')
    setActionNotes('')
    setActionError(null)
  }

  const closeAction = () => {
    setActionItem(null)
    setActionType(null)
    setActionQty('')
    setActionTo('')
    setActionNotes('')
    setActionError(null)
  }

  const confirmAction = async () => {
    if (!actionItem || !actionType) return
    setActionLoading(true)
    setActionError(null)
    try {
      const qty = parseFloat(actionQty)
      if (!qty || qty <= 0) { setActionError('Ingrese una cantidad válida'); setActionLoading(false); return }

      if (actionType === 'ENTRADA') {
        await InventoryService.registerEntry({ item_id: actionItem.id, quantity: qty, notes: actionNotes || undefined })
      } else if (actionType === 'SALIDA') {
        await InventoryService.registerExit({ item_id: actionItem.id, quantity: qty, notes: actionNotes || undefined })
      } else if (actionType === 'TRANSFERENCIA') {
        if (!actionTo.trim()) { setActionError('Ingrese ubicación destino'); setActionLoading(false); return }
        await InventoryService.transferItem({ item_id: actionItem.id, quantity: qty, to_location: actionTo.trim(), notes: actionNotes || undefined })
      }

      closeAction()
      showModal({ title: 'Operación exitosa', message: `${actionType === 'ENTRADA' ? 'Entrada' : actionType === 'SALIDA' ? 'Salida' : 'Transferencia'} registrada correctamente.`, type: 'success', confirmText: 'Aceptar', showCancel: false, onConfirm: loadItems })
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Error')
    } finally {
      setActionLoading(false)
    }
  }

  const showHistoryFor = async (id: number, name: string) => {
    setHistoryItem({ id, name })
    try {
      const data = await InventoryService.getMovements(id)
      setMovements(data)
      setShowHistory(true)
    } catch {
      showModal({ title: 'Error', message: 'Error al cargar historial', type: 'danger', confirmText: 'Aceptar', showCancel: false })
    }
  }

  const showAllHistory = async () => {
    setHistoryItem(null)
    try {
      const data = await InventoryService.getMovements()
      setMovements(data)
      setShowHistory(true)
    } catch {
      showModal({ title: 'Error', message: 'Error al cargar historial', type: 'danger', confirmText: 'Aceptar', showCancel: false })
    }
  }

  const handleDelete = (id: number, name: string) => {
    showModal({
      title: 'Eliminar',
      message: `¿Eliminar "${name}" del inventario?`,
      type: 'warning',
      confirmText: 'Eliminar',
      showCancel: true,
      onConfirm: async () => {
        try {
          await InventoryService.remove(id)
          showModal({ title: 'Eliminado', message: 'Ítem eliminado correctamente.', type: 'success', confirmText: 'Aceptar', showCancel: false, onConfirm: loadItems })
        } catch {
          showModal({ title: 'Error', message: 'Error al eliminar', type: 'danger', confirmText: 'Aceptar', showCancel: false })
        }
      }
    })
  }

  const getStatusColor = (s: string) => {
    const map: Record<string, string> = {
      'Disponible': 'bg-green-100 text-green-800 border border-green-200',
      'Agotado': 'bg-red-100 text-red-800 border border-red-200',
      'Vencido': 'bg-red-100 text-red-800 border border-red-200',
      'Por Vencer': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
    }
    return map[s] || 'bg-gray-100 text-gray-800 border border-gray-200'
  }

  const renderActionModal = () => {
    if (!actionItem || !actionType) return null
    const title = actionType === 'ENTRADA' ? 'Registrar Entrada' : actionType === 'SALIDA' ? 'Registrar Salida' : 'Transferir'

    return (
      <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={closeAction}>
        <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
          <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
          <p className="text-sm text-gray-500 mb-4">
            {actionItem.product_name} — Stock: {Number(actionItem.current_stock).toFixed(2)}
            {actionItem.location ? ` — ${actionItem.location}` : ''}
          </p>
          {actionError && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">{actionError}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad *</label>
              <input type="number" step="0.01" min="0.01" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={actionQty} onChange={e => setActionQty(e.target.value)} disabled={actionLoading} autoFocus />
            </div>
            {actionType === 'TRANSFERENCIA' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación Destino *</label>
                <input type="text" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={actionTo} onChange={e => setActionTo(e.target.value)} placeholder="Ej: Bodega Norte" disabled={actionLoading} />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notas</label>
              <textarea className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" value={actionNotes} onChange={e => setActionNotes(e.target.value)} rows={2} disabled={actionLoading} />
            </div>
          </div>
          <div className="flex gap-3 mt-6 pt-4 border-t">
            <button onClick={confirmAction} className="flex-1 bg-gradient-to-r from-primary to-primaryDark text-white font-medium py-2.5 px-4 rounded-lg hover:shadow-lg transition-all disabled:opacity-50" disabled={actionLoading}>
              {actionLoading ? 'Procesando...' : 'Confirmar'}
            </button>
            <button onClick={closeAction} className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors" disabled={actionLoading}>Cancelar</button>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando inventario...</p>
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
            <button onClick={loadItems} className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-lg font-medium transition-colors">Reintentar</button>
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

      {renderActionModal()}

      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center"><ArchiveBoxIcon className="w-8 h-8 text-white" /></div>
            <div><h1 className="text-3xl font-bold text-gray-800">Inventario</h1><p className="text-gray-600 mt-1">Control de existencias y movimientos</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={showAllHistory} className="flex items-center gap-2 px-4 py-2.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-xl hover:bg-purple-100 transition-all font-medium text-sm"><ClockIcon className="w-5 h-5" /> Historial</button>
            <button onClick={loadItems} className="p-3 text-gray-600 hover:text-primary hover:bg-white rounded-xl transition-all" title="Refrescar"><ArrowPathIcon className="w-6 h-6" /></button>
          </div>
        </div>
      </div>

      {/* History section */}
      {showHistory && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white flex justify-between items-center">
            <h3 className="font-bold text-gray-700">{historyItem ? `Historial: ${historyItem.name}` : 'Todos los movimientos'}</h3>
            <button onClick={() => setShowHistory(false)} className="text-sm text-gray-500 hover:text-gray-700 font-medium">Cerrar</button>
          </div>
          <div className="overflow-x-auto max-h-80 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase">Producto</th>
                  <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                  <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase">Cantidad</th>
                  <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase">Origen / Destino</th>
                  <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase">Notas</th>
                  <th className="py-2 px-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {movements.length === 0 ? (
                  <tr><td colSpan={6} className="py-8 text-center text-gray-400">Sin movimientos</td></tr>
                ) : (
                  movements.map(m => (
                    <tr key={m.id} className="hover:bg-gray-50">
                      <td className="py-2 px-3 font-medium">{m.product_name || `#${m.item_id}`}</td>
                      <td className="py-2 px-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${m.type === 'ENTRADA' ? 'text-green-600 bg-green-50' : m.type === 'SALIDA' ? 'text-red-600 bg-red-50' : 'text-blue-600 bg-blue-50'}`}>{m.type}</span>
                      </td>
                      <td className="py-2 px-3 font-mono">{Number(m.quantity).toFixed(2)}</td>
                      <td className="py-2 px-3 text-gray-600">
                        {m.type === 'ENTRADA' && (m.to_location || '—')}
                        {m.type === 'SALIDA' && (m.from_location || '—')}
                        {m.type === 'TRANSFERENCIA' && `${m.from_location || '?'} → ${m.to_location || '?'}`}
                      </td>
                      <td className="py-2 px-3 text-gray-500 italic max-w-[200px] truncate">{m.notes || '—'}</td>
                      <td className="py-2 px-3 text-gray-500">{new Date(m.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white flex justify-between items-center">
          <div><h2 className="text-xl font-bold text-gray-800">Productos en Inventario</h2><p className="text-sm text-gray-600 mt-1">{items.length} producto(s)</p></div>
          <button onClick={() => { setEditing(null); setShowForm(true) }} className="bg-gradient-to-r from-primary to-primaryDark text-white font-medium py-2.5 px-4 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"><PlusIcon className="w-5 h-5" /> <span>Nuevo</span></button>
        </div>

        {showForm && (
          <div className="p-6 border-b">
            <InventoryForm item={editing} onSuccess={() => { setShowForm(false); setEditing(null); loadItems() }} onCancel={() => { setShowForm(false); setEditing(null) }} />
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Actual</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Mín.</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unidad</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lote</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vencimiento</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 px-4 text-center text-gray-500">
                    <ArchiveBoxIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-400 text-lg font-medium">Inventario vacío</p>
                    <p className="text-gray-500 text-sm mt-2">Agrega productos al inventario</p>
                  </td>
                </tr>
              ) : (
                items.map(it => (
                  <tr key={it.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mr-3"><ArchiveBoxIcon className="w-5 h-5 text-primary" /></div>
                        <p className="font-semibold text-gray-900">{it.product_name}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">{it.category || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">{it.location || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4">
                      <span className={`font-semibold text-sm ${Number(it.current_stock) <= Number(it.min_stock) ? 'text-red-600' : 'text-green-600'}`}>{Number(it.current_stock).toFixed(2)}</span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">{Number(it.min_stock).toFixed(2)}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">{it.unit || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4 text-sm font-mono text-gray-700">{it.lot || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {it.expiration_date ? new Date(it.expiration_date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }) : <span className="text-gray-400 italic">—</span>}
                    </td>
                    <td className="py-4 px-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(it.status)}`}>{it.status}</span></td>
                    <td className="py-4 px-4">
                      <div className="flex gap-1">
                        <button onClick={() => openAction(it, 'ENTRADA')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all" title="Entrada"><ArrowRightOnRectangleIcon className="w-4 h-4" /></button>
                        <button onClick={() => openAction(it, 'SALIDA')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Salida"><ArrowLeftOnRectangleIcon className="w-4 h-4" /></button>
                        <button onClick={() => openAction(it, 'TRANSFERENCIA')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Transferir"><ArrowUpTrayIcon className="w-4 h-4" /></button>
                        <button onClick={() => showHistoryFor(it.id, it.product_name)} className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-all" title="Historial"><ClockIcon className="w-4 h-4" /></button>
                        <button onClick={() => { setEditing(it); setShowForm(true) }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Editar"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(it.id, it.product_name)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Eliminar"><TrashIcon className="w-4 h-4" /></button>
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
