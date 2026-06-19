import { useState } from "react";
import { Plus, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const shipments = [
  { id: "TR-2025-034", origin: "Horno Central", dest: "Boda Salón Imperial", carrier: "Transporte Rápido Express", datetime: "12/06 10:00", product: "Pastel de Boda (2 pisos)", qty: 1, status: "en camino" },
  { id: "TR-2025-033", origin: "Horno Central", dest: "Sucursal Norte", carrier: "Juan Pérez", datetime: "12/06 08:30", product: "Cupcakes Decorados", qty: 60, status: "entregado" },
  { id: "TR-2025-032", origin: "Horno Central", dest: "Sucursal Sur", carrier: "Logística Valle", datetime: "12/06 09:00", product: "Torta Floral + Galletas", qty: 4, status: "retrasado" },
  { id: "TR-2025-031", origin: "Sucursal Norte", dest: "Evento Corporativo", carrier: "Transporte Rápido Express", datetime: "11/06 14:00", product: "Galletas decoradas", qty: 120, status: "entregado" },
  { id: "TR-2025-030", origin: "Horno Central", dest: "Sucursal Centro", carrier: "Juan Pérez", datetime: "13/06 07:30", product: "Cheesecake de Frutilla", qty: 5, status: "programado" },
];

const timelineSteps = ["Registrado", "Asignado", "En Camino", "Recibido", "Confirmado"];

export function TransportPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<string | null>(null);

  const selected = shipments.find(s => s.id === selectedShipment);
  const activeStep = selected
    ? selected.status === "programado" ? 1
      : selected.status === "en camino" ? 2
        : selected.status === "entregado" ? 3
          : selected.status === "retrasado" ? 2 : 4
    : 0;

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: "Programados", value: 1, color: "#F59E0B" },
          { label: "En Camino", value: 1, color: "#3B82F6" },
          { label: "Entregados hoy", value: 2, color: "#22C55E" },
          { label: "Retrasados", value: 1, color: "#E05252" },
          { label: "Total mes", value: 34, color: "#B85C7A" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color, fontSize: "22px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#6B6B6B", fontSize: "12px" }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Lista de Traslados</div>
        <button onClick={() => setShowForm(true)}
          style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
          <Plus className="w-4 h-4" /> Nuevo Traslado
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              {["Código", "Origen", "Destino", "Transportista", "Fecha y Hora", "Producto", "Cant.", "Estado", "Timeline"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shipments.map((s, i) => (
              <tr key={s.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8", cursor: "pointer" }}
                onClick={() => setSelectedShipment(s.id === selectedShipment ? null : s.id)}>
                <td style={{ padding: "12px 14px", color: "#B85C7A", fontSize: "13px", fontWeight: 600 }}>{s.id}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{s.origin}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "12px", fontWeight: 500 }}>{s.dest}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{s.carrier}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{s.datetime}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "11px" }}>{s.product}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }}>{s.qty}</td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={s.status} /></td>
                <td style={{ padding: "12px 14px" }}>
                  <button style={{ color: "#3B82F6", fontSize: "11px" }}>Ver timeline</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Timeline panel */}
      {selected && (
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>
              Timeline — {selected.id}: {selected.dest}
            </h3>
            <button onClick={() => setSelectedShipment(null)} style={{ color: "#6B6B6B" }}><X className="w-4 h-4" /></button>
          </div>
          <div className="flex items-center gap-0">
            {timelineSteps.map((step, idx) => {
              const done = idx <= activeStep;
              const active = idx === activeStep;
              return (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%",
                      background: done ? (active ? "#B85C7A" : "#86A788") : "#F3F4F6",
                      color: done ? "#ffffff" : "#6B6B6B",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: 700,
                      border: active ? "3px solid #B85C7A40" : "none"
                    }}>
                      {idx + 1}
                    </div>
                    <span style={{ color: done ? "#2F2F2F" : "#6B6B6B", fontSize: "11px", fontWeight: done ? 600 : 400, marginTop: 6, whiteSpace: "nowrap" }}>
                      {step}
                    </span>
                  </div>
                  {idx < timelineSteps.length - 1 && (
                    <div style={{ flex: 1, height: 2, background: idx < activeStep ? "#86A788" : "#F3F4F6", margin: "0 4px", marginBottom: 20 }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 480 }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Nuevo Traslado</h3>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Origen", type: "select", options: ["Horno Central", "Sucursal Norte", "Sucursal Centro", "Sucursal Sur"] },
                { label: "Destino", placeholder: "Ej: Sucursal Norte" },
                { label: "Producto", placeholder: "Nombre del producto" },
                { label: "Cantidad", placeholder: "Cantidad" },
                { label: "Transportista", type: "select", options: ["Transporte Rápido Express", "Juan Pérez", "Logística Valle"] },
                { label: "Fecha", type: "date" },
                { label: "Hora Estimada", type: "time" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">{f.label}</label>
                  {f.type === "select" ? (
                    <select style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
                      {f.options!.map(o => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input type={f.type || "text"} placeholder={f.placeholder}
                      style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowForm(false)}
                style={{ border: "1.5px solid rgba(0,0,0,0.1)", color: "#6B6B6B", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl">Cancelar</button>
              <button onClick={() => setShowForm(false)}
                style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl text-white shadow">Registrar Traslado</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
