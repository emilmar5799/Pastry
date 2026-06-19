import { useState, useEffect } from 'react'
import type { Supplier } from '../../types/Supplier'
import * as SupplierService from '../../services/supplier.service'
import { useModal } from '../../hooks/useModal'
import Modal, { ModalButtons } from '../../components/ui/Modal'
import SupplierForm from './SupplierForm'
import {
  BuildingStorefrontIcon,
  PlusIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  PhoneIcon,
  EnvelopeIcon,
  StarIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/outline'

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Supplier | null>(null)

  const { modalConfig, isModalOpen, isLoading, showModal, hideModal, handleConfirm } = useModal()

  const loadSuppliers = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await SupplierService.getAll()
      setSuppliers(data)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error al cargar proveedores'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadSuppliers() }, [])

  const handleDelete = (id: number, name: string) => {
    showModal({
      title: 'Eliminar Proveedor',
      message: `¿Estás seguro de eliminar al proveedor "${name}"?`,
      type: 'warning',
      confirmText: 'Eliminar',
      showCancel: true,
      onConfirm: async () => {
        try {
          await SupplierService.remove(id)
          showModal({
            title: 'Proveedor Eliminado',
            message: `El proveedor "${name}" ha sido eliminado correctamente.`,
            type: 'success',
            confirmText: 'Aceptar',
            showCancel: false,
            onConfirm: loadSuppliers
          })
        } catch {
          showModal({
            title: 'Error',
            message: 'Error al eliminar el proveedor',
            type: 'danger',
            confirmText: 'Aceptar',
            showCancel: false,
          })
        }
      }
    })
  }

  const getStatusColor = (status: string) => {
    const map: Record<string, string> = {
      'Activo': 'bg-green-100 text-green-800 border border-green-200',
      'Inactivo': 'bg-red-100 text-red-800 border border-red-200',
    }
    return map[status] || 'bg-gray-100 text-gray-800 border border-gray-200'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando proveedores...</p>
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
            <h3 className="font-bold text-red-800 mb-2">Error al cargar proveedores</h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={loadSuppliers}
              className="bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Reintentar
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Modal
        isOpen={isModalOpen}
        onClose={hideModal}
        title={modalConfig?.title || ''}
        type={modalConfig?.type || 'info'}
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">{modalConfig?.message}</p>
          <ModalButtons
            onConfirm={modalConfig?.onConfirm ? handleConfirm : undefined}
            onCancel={modalConfig?.showCancel ? hideModal : undefined}
            confirmText={modalConfig?.confirmText}
            confirmType={modalConfig?.type === 'danger' ? 'danger' : 'primary'}
            loading={isLoading}
            showCancel={modalConfig?.showCancel}
          />
        </div>
      </Modal>

      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primaryDark rounded-xl flex items-center justify-center">
              <BuildingStorefrontIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Proveedores</h1>
              <p className="text-gray-600 mt-1">Administra los proveedores del sistema</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={loadSuppliers}
              className="p-3 text-gray-600 hover:text-primary hover:bg-white rounded-xl transition-all"
              title="Refrescar lista"
            >
              <ArrowPathIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Lista de Proveedores</h2>
            <p className="text-sm text-gray-600 mt-1">{suppliers.length} proveedor(es) encontrado(s)</p>
          </div>
          <button
            onClick={() => { setEditing(null); setShowForm(true) }}
            className="bg-gradient-to-r from-primary to-primaryDark text-white font-medium py-2.5 px-4 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Nuevo Proveedor</span>
          </button>
        </div>

        {showForm && (
          <div className="p-6 border-b">
            <SupplierForm
              supplier={editing}
              onSuccess={() => { setShowForm(false); setEditing(null); loadSuppliers() }}
              onCancel={() => { setShowForm(false); setEditing(null) }}
            />
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Proveedor</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teléfono</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Correo</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Insumo Principal</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Última Compra</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Calificación</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cumplimiento</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {suppliers.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 px-4 text-center text-gray-500">
                    <BuildingStorefrontIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-400 text-lg font-medium">No hay proveedores registrados</p>
                    <p className="text-gray-500 text-sm mt-2">Haz clic en "Nuevo Proveedor" para agregar uno</p>
                  </td>
                </tr>
              ) : (
                suppliers.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mr-3">
                          <BuildingStorefrontIcon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{s.name}</p>
                          <p className="text-xs text-gray-500">ID: {s.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {s.phone ? (
                        <div className="flex items-center gap-1.5 text-sm">
                          <PhoneIcon className="w-4 h-4 text-gray-400" />
                          <span className="font-mono">{s.phone}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm italic">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {s.email ? (
                        <div className="flex items-center gap-1.5 text-sm">
                          <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                          <span>{s.email}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm italic">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">{s.main_supply || <span className="text-gray-400 italic">—</span>}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(s.status)}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {s.last_purchase
                        ? new Date(s.last_purchase).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
                        : <span className="text-gray-400 italic">—</span>}
                    </td>
                    <td className="py-4 px-4">
                      {s.rating ? (
                        <div className="flex items-center gap-1">
                          <StarIcon className="w-4 h-4 text-yellow-400" />
                          <span className="text-sm font-medium">{s.rating}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm italic">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {s.compliance ? (
                        <div className="flex items-center gap-1">
                          <CheckBadgeIcon className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium">{s.compliance}%</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm italic">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => { setEditing(s); setShowForm(true) }}
                          className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                          title="Editar proveedor"
                        >
                          <PencilIcon className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id, s.name)}
                          className="p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          title="Eliminar proveedor"
                        >
                          <TrashIcon className="w-5 h-5" />
                        </button>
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
