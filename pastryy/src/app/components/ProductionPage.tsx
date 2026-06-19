import { useState } from "react";
import { Plus, CheckSquare, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const orders = [
  { id: "OP-2025-022", product: "Torta Floral Personalizada", qty: 3, date: "12/06/2025", responsible: "Ana Torres", status: "en produccion", inputs: "Harina 3kg, Azúcar 2kg, Mantequilla 1.5kg, Chocolate 0.5kg" },
  { id: "OP-2025-021", product: "Cupcakes Decorados (docena)", qty: 10, date: "12/06/2025", responsible: "Roberto Quispe", status: "programado", inputs: "Harina 2kg, Azúcar 1.5kg, Mantequilla 1kg, Colorante 5u" },
  { id: "OP-2025-020", product: "Cheesecake de Frutilla", qty: 5, date: "11/06/2025", responsible: "Ana Torres", status: "terminado", inputs: "Crema 2L, Frutilla 1kg, Azúcar 0.5kg, Base decorativa 5u" },
  { id: "OP-2025-019", product: "Pastel de Boda (2 pisos)", qty: 1, date: "10/06/2025", responsible: "Roberto Quispe", status: "despachado", inputs: "Harina 4kg, Azúcar 3kg, Mantequilla 2kg, Fondant 2kg" },
  { id: "OP-2025-018", product: "Galletas Decoradas (caja 24u)", qty: 8, date: "09/06/2025", responsible: "Ana Torres", status: "terminado", inputs: "Harina 1.5kg, Azúcar 1kg, Mantequilla 0.8kg" },
];

export function ProductionPage() {
  const [showLote, setShowLote] = useState(false);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Programadas", value: 1, color: "#F59E0B", bg: "#FEF9C3" },
          { label: "En Producción", value: 1, color: "#3B82F6", bg: "#DBEAFE" },
          { label: "Terminadas", value: 2, color: "#22C55E", bg: "#DCFCE7" },
          { label: "Despachadas", value: 1, color: "#86A788", bg: "#D1FAE5" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color, fontSize: "22px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#6B6B6B", fontSize: "12px" }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Órdenes de Producción</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowLote(true)}
            style={{ background: "linear-gradient(135deg, #86A788, #5A7A5C)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
            <CheckSquare className="w-4 h-4" /> Registrar Lote Terminado
          </button>
          <button style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
            <Plus className="w-4 h-4" /> Nueva Orden
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              {["Código", "Producto", "Cantidad", "Fecha", "Responsable", "Estado", "Insumos Requeridos"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={o.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                <td style={{ padding: "12px 14px", color: "#B85C7A", fontSize: "13px", fontWeight: 600 }}>{o.id}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{o.product}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px", fontWeight: 700 }}>{o.qty} u</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{o.date}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{o.responsible}</td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={o.status} /></td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "11px", maxWidth: 240 }}>{o.inputs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lote terminado modal */}
      {showLote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 480 }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Registrar Lote Terminado</h3>
              <button onClick={() => setShowLote(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Producto", type: "select", options: ["Torta Floral", "Cupcakes Decorados", "Cheesecake"] },
                { label: "Cantidad Producida", placeholder: "Ej: 3" },
                { label: "Fecha", type: "date" },
                { label: "Responsable", placeholder: "Nombre del responsable" },
                { label: "Código de Lote", placeholder: "Ej: L-2025-035" },
                { label: "Ubicación Destino", type: "select", options: ["Horno Central", "Sucursal Norte", "Sucursal Centro", "Sucursal Sur"] },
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
              <div className="col-span-2">
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Observaciones</label>
                <textarea rows={2} placeholder="Observaciones del lote..."
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F", resize: "none" }} />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowLote(false)}
                style={{ border: "1.5px solid rgba(0,0,0,0.1)", color: "#6B6B6B", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl">Cancelar</button>
              <button onClick={() => setShowLote(false)}
                style={{ background: "linear-gradient(135deg, #86A788, #5A7A5C)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl text-white shadow">Registrar Lote</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
