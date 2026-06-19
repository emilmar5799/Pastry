import { Shield, Database, Bell, Clock, Lock, AlertTriangle } from "lucide-react";

const auditLog = [
  { user: "María Condori", action: "Creó orden de compra OC-2025-041", date: "12/06/2025 09:10", module: "Compras", type: "Creación" },
  { user: "Ana Torres", action: "Actualizó estado de producción OP-2025-022 a 'En Producción'", date: "12/06/2025 08:45", module: "Producción", type: "Modificación" },
  { user: "Carlos Ramos", action: "Registró entrada de inventario — 98 kg harina", date: "11/06/2025 14:30", module: "Inventario", type: "Creación" },
  { user: "Sistema", action: "Solicitud automática SR-2025-018 generada por stock bajo", date: "11/06/2025 10:00", module: "Reabastecimiento", type: "Automático" },
  { user: "Gloria Arias", action: "Modificó permisos del rol 'Transportista'", date: "10/06/2025 16:55", module: "Usuarios", type: "Modificación" },
  { user: "María Condori", action: "Canceló orden de compra OC-2025-036", date: "28/05/2025 11:30", module: "Compras", type: "Eliminación" },
];

const typeColors: Record<string, { bg: string; color: string }> = {
  "Creación": { bg: "#DCFCE7", color: "#16A34A" },
  "Modificación": { bg: "#DBEAFE", color: "#2563EB" },
  "Eliminación": { bg: "#FEE2E2", color: "#DC2626" },
  "Automático": { bg: "#F3E8FF", color: "#7C3AED" },
};

export function SettingsPage() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* Stock parameters */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5" style={{ color: "#F59E0B" }} />
            <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Parámetros de Stock Mínimo</h3>
          </div>
          <div className="space-y-3">
            {[
              { insumo: "Harina de trigo", unit: "kg", min: 50 },
              { insumo: "Azúcar blanca", unit: "kg", min: 60 },
              { insumo: "Mantequilla", unit: "kg", min: 20 },
              { insumo: "Chocolate amargo", unit: "kg", min: 10 },
              { insumo: "Crema de leche", unit: "L", min: 20 },
            ].map(item => (
              <div key={item.insumo} className="flex items-center justify-between">
                <div>
                  <div style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{item.insumo}</div>
                  <div style={{ color: "#6B6B6B", fontSize: "11px" }}>Unidad: {item.unit}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span style={{ color: "#6B6B6B", fontSize: "12px" }}>Stock mín.:</span>
                  <input defaultValue={item.min} type="number"
                    style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "4px 8px", fontSize: "13px", outline: "none", width: 70, fontFamily: "Inter, sans-serif", color: "#2F2F2F", textAlign: "center" }} />
                  <span style={{ color: "#6B6B6B", fontSize: "12px" }}>{item.unit}</span>
                </div>
              </div>
            ))}
          </div>
          <button style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "12px", fontFamily: "Inter, sans-serif", marginTop: 14 }}
            className="px-4 py-2 rounded-lg text-white shadow">
            Guardar parámetros
          </button>
        </div>

        {/* Security */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5" style={{ color: "#B85C7A" }} />
            <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Seguridad de Sesiones</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: "Bloqueo por intentos fallidos", sub: "Bloquear cuenta después de 5 intentos", checked: true, icon: Lock },
              { label: "Tiempo de sesión activa", sub: "Cerrar sesión automáticamente", checked: true, icon: Clock },
              { label: "Notificaciones por cambios críticos", sub: "Alertas por email al administrador", checked: true, icon: Bell },
              { label: "Respaldo automático", sub: "Copia de seguridad diaria a las 02:00", checked: true, icon: Database },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.1)", borderRadius: 10, padding: "10px 14px" }}
                  className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" style={{ color: "#B85C7A" }} />
                    <div>
                      <div style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{item.label}</div>
                      <div style={{ color: "#6B6B6B", fontSize: "11px" }}>{item.sub}</div>
                    </div>
                  </div>
                  <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                    <input type="checkbox" defaultChecked={item.checked} style={{ accentColor: "#B85C7A" }} className="w-4 h-4" />
                  </label>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Tiempo de sesión (min)</label>
              <input type="number" defaultValue={30}
                style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "6px 10px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
            </div>
            <div>
              <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Intentos antes de bloqueo</label>
              <input type="number" defaultValue={5}
                style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "6px 10px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Audit log */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
        <div style={{ background: "#FFF8F2", padding: "14px 20px", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
          <span style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Auditoría del Sistema</span>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
              {["Usuario", "Acción realizada", "Fecha", "Módulo", "Tipo"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "10px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {auditLog.map((log, i) => {
              const tc = typeColors[log.type] || { bg: "#F3F4F6", color: "#6B7280" };
              return (
                <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                  <td style={{ padding: "10px 14px", color: "#2F2F2F", fontSize: "12px", fontWeight: 500 }}>{log.user}</td>
                  <td style={{ padding: "10px 14px", color: "#6B6B6B", fontSize: "12px", maxWidth: 280 }}>{log.action}</td>
                  <td style={{ padding: "10px 14px", color: "#6B6B6B", fontSize: "11px", whiteSpace: "nowrap" }}>{log.date}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ background: "#F0F9F0", color: "#4B7A4D", fontSize: "11px", fontWeight: 500, padding: "2px 8px", borderRadius: 999 }}>{log.module}</span>
                  </td>
                  <td style={{ padding: "10px 14px" }}>
                    <span style={{ background: tc.bg, color: tc.color, fontSize: "11px", fontWeight: 600, padding: "2px 8px", borderRadius: 999 }}>{log.type}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
