import { useState } from "react";
import { Plus, Edit, Trash2, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const users = [
  { id: 1, name: "Gloria Arias", email: "g.arias@pastryflora.com", role: "Administrador", status: "activo", lastAccess: "12/06/2025 08:32" },
  { id: 2, name: "María Condori", email: "m.condori@pastryflora.com", role: "Encargada de Compras", status: "activo", lastAccess: "12/06/2025 09:10" },
  { id: 3, name: "Ana Torres", email: "a.torres@pastryflora.com", role: "Encargada de Producción", status: "activo", lastAccess: "12/06/2025 07:55" },
  { id: 4, name: "Carlos Ramos", email: "c.ramos@pastryflora.com", role: "Encargado de Inventario", status: "activo", lastAccess: "11/06/2025 17:42" },
  { id: 5, name: "Juan Pérez", email: "j.perez@pastryflora.com", role: "Transportista", status: "activo", lastAccess: "12/06/2025 06:30" },
  { id: 6, name: "Roberto Quispe", email: "r.quispe@pastryflora.com", role: "Encargado de Producción", status: "activo", lastAccess: "12/06/2025 08:00" },
  { id: 7, name: "Pedro Salinas", email: "p.salinas@pastryflora.com", role: "Gerente", status: "activo", lastAccess: "11/06/2025 16:00" },
  { id: 8, name: "Luis Mamani", email: "l.mamani@pastryflora.com", role: "Usuario de Consulta", status: "inactivo", lastAccess: "05/06/2025 11:20" },
];

const permissions = [
  "Ver proveedores", "Crear compras", "Aprobar solicitudes",
  "Modificar inventario", "Registrar transporte", "Confirmar entrega",
  "Ver reportes", "Administrar usuarios",
];

const roleColors: Record<string, { bg: string; color: string }> = {
  "Administrador": { bg: "#FCE7F3", color: "#B85C7A" },
  "Encargada de Compras": { bg: "#DBEAFE", color: "#2563EB" },
  "Encargada de Producción": { bg: "#D1FAE5", color: "#16A34A" },
  "Encargado de Inventario": { bg: "#FEF9C3", color: "#CA8A04" },
  "Encargado de Producción": { bg: "#D1FAE5", color: "#16A34A" },
  "Transportista": { bg: "#F3E8FF", color: "#7C3AED" },
  "Gerente": { bg: "#FFE4E6", color: "#E11D48" },
  "Usuario de Consulta": { bg: "#F3F4F6", color: "#6B7280" },
};

export function UsersPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total usuarios", value: 8, color: "#B85C7A" },
          { label: "Activos", value: 7, color: "#22C55E" },
          { label: "Inactivos", value: 1, color: "#6B6B6B" },
          { label: "Roles definidos", value: 7, color: "#3B82F6" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color, fontSize: "22px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#6B6B6B", fontSize: "12px" }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Gestión de Usuarios</div>
        <button onClick={() => setShowForm(true)}
          style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
          <Plus className="w-4 h-4" /> Nuevo Usuario
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Users table */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="col-span-2 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
                {["Nombre", "Correo", "Rol", "Estado", "Último Acceso", "Acciones"].map(h => (
                  <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => {
                const rc = roleColors[u.role] || { bg: "#F3F4F6", color: "#6B7280" };
                return (
                  <tr key={u.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                    <td style={{ padding: "12px 14px" }}>
                      <div className="flex items-center gap-2">
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #B85C7A, #C97090)", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff", fontSize: "11px", fontWeight: 700 }}>
                          {u.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <span style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{u.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#3B82F6", fontSize: "12px" }}>{u.email}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: rc.bg, color: rc.color, fontSize: "11px", fontWeight: 500, padding: "2px 8px", borderRadius: 999 }}>{u.role}</span>
                    </td>
                    <td style={{ padding: "12px 14px" }}><StatusBadge status={u.status} /></td>
                    <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "11px" }}>{u.lastAccess}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <div className="flex items-center gap-1">
                        <button style={{ color: "#F59E0B" }} className="p-1 rounded hover:bg-yellow-50"><Edit className="w-3.5 h-3.5" /></button>
                        <button style={{ color: "#E05252" }} className="p-1 rounded hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Permissions panel */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <h3 style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600, marginBottom: 12 }}>Permisos del Sistema</h3>
          <p style={{ color: "#6B6B6B", fontSize: "11px", marginBottom: 14 }}>Configura los permisos por módulo para cada rol.</p>
          <div className="space-y-2">
            {permissions.map(perm => (
              <div key={perm} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: "#FFF8F2", borderRadius: 8, border: "1px solid rgba(184,92,122,0.1)" }}>
                <span style={{ color: "#2F2F2F", fontSize: "12px" }}>{perm}</span>
                <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                  <input type="checkbox" defaultChecked={perm !== "Administrar usuarios"} style={{ accentColor: "#B85C7A" }} className="w-4 h-4" />
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 460 }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Nuevo Usuario</h3>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            <div className="space-y-3">
              {[
                { label: "Nombre completo", placeholder: "Nombre y apellido" },
                { label: "Correo electrónico", placeholder: "email@pastryflora.com" },
                { label: "Contraseña temporal", placeholder: "Mín. 8 caracteres" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">{f.label}</label>
                  <input placeholder={f.placeholder}
                    style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
                </div>
              ))}
              <div>
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Rol</label>
                <select style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
                  {["Administrador", "Encargada de Compras", "Encargada de Producción", "Encargado de Inventario", "Transportista", "Gerente", "Usuario de Consulta"].map(r => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowForm(false)}
                style={{ border: "1.5px solid rgba(0,0,0,0.1)", color: "#6B6B6B", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl">Cancelar</button>
              <button onClick={() => setShowForm(false)}
                style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl text-white shadow">Crear Usuario</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
