import { useState } from "react";
import { Plus, Eye, Edit, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const orders = [
  { id: "OC-2025-041", supplier: "Molino San Pedro", date: "10/06/2025", items: "Harina (100 kg), Semolina (50 kg)", total: "S/. 420.00", status: "confirmada", responsible: "María Condori" },
  { id: "OC-2025-040", supplier: "Lácteos Del Valle", date: "08/06/2025", items: "Mantequilla (30 kg), Crema (20 L)", total: "S/. 380.00", status: "recibida", responsible: "Carlos Ramos" },
  { id: "OC-2025-039", supplier: "DulceMix", date: "05/06/2025", items: "Azúcar (80 kg), Colorante (10 u)", total: "S/. 250.00", status: "pendiente", responsible: "María Condori" },
  { id: "OC-2025-038", supplier: "Empaques Andinos", date: "03/06/2025", items: "Cajas de pastel (200 u), Bases (100 u)", total: "S/. 180.00", status: "enviada", responsible: "Pedro Salinas" },
  { id: "OC-2025-037", supplier: "FrutaFresca SA", date: "01/06/2025", items: "Frutilla (25 kg), Mango (10 kg)", total: "S/. 145.00", status: "recibida", responsible: "Carlos Ramos" },
  { id: "OC-2025-036", supplier: "ChocoImport", date: "28/05/2025", items: "Chocolate amargo (15 kg)", total: "S/. 320.00", status: "cancelado", responsible: "María Condori" },
];

const comparison = [
  { item: "Harina de trigo", requested: 100, received: 98, diff: -2, note: "2 kg en mal estado" },
  { item: "Mantequilla sin sal", requested: 30, received: 30, diff: 0, note: "—" },
  { item: "Crema de leche", requested: 20, received: 18, diff: -2, note: "Retraso en despacho" },
  { item: "Azúcar blanca", requested: 80, received: 80, diff: 0, note: "—" },
];

export function PurchasesPage() {
  const [showForm, setShowForm] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {["Todos", "Pendiente", "Enviada", "Confirmada", "Recibida", "Cancelada"].map(st => (
            <button key={st}
              style={{
                background: st === "Todos" ? "#B85C7A" : "#ffffff",
                color: st === "Todos" ? "#ffffff" : "#6B6B6B",
                border: "1px solid rgba(0,0,0,0.08)",
                fontSize: "12px", fontFamily: "Inter, sans-serif"
              }}
              className="px-3 py-1.5 rounded-lg">
              {st}
            </button>
          ))}
        </div>
        <button onClick={() => setShowForm(true)}
          style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
          <Plus className="w-4 h-4" /> Nueva Orden de Compra
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total órdenes", value: 6, color: "#B85C7A" },
          { label: "Monto total", value: "S/. 1,695", color: "#2F2F2F" },
          { label: "Pendientes", value: 2, color: "#F59E0B" },
          { label: "Recibidas", value: 2, color: "#22C55E" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color, fontSize: "22px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#6B6B6B", fontSize: "12px" }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              {["Código de Orden", "Proveedor", "Fecha", "Insumos Solicitados", "Total Estimado", "Estado", "Responsable", "Acciones"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={o.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                <td style={{ padding: "12px 14px", color: "#B85C7A", fontSize: "13px", fontWeight: 600 }}>{o.id}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px" }}>{o.supplier}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{o.date}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "11px", maxWidth: 200 }}>{o.items}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }}>{o.total}</td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={o.status} /></td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{o.responsible}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setShowCompare(true)} style={{ color: "#3B82F6" }} className="p-1 rounded hover:bg-blue-50"><Eye className="w-3.5 h-3.5" /></button>
                    <button style={{ color: "#F59E0B" }} className="p-1 rounded hover:bg-yellow-50"><Edit className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New order modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 560, maxHeight: "90vh", overflow: "auto" }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Nueva Orden de Compra</h3>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Proveedor</label>
                <select style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
                  <option>Molino San Pedro</option>
                  <option>Lácteos Del Valle</option>
                  <option>DulceMix</option>
                  <option>Empaques Andinos</option>
                </select>
              </div>
              {[
                { label: "Insumos", placeholder: "Harina, azúcar..." },
                { label: "Cantidad", placeholder: "Ej: 100 kg" },
                { label: "Unidad de medida", placeholder: "kg, L, u..." },
                { label: "Precio estimado", placeholder: "S/. 0.00" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">{f.label}</label>
                  <input placeholder={f.placeholder}
                    style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
                </div>
              ))}
              <div>
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Fecha requerida</label>
                <input type="date"
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
              </div>
              <div className="col-span-2">
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Observaciones</label>
                <textarea rows={2} placeholder="Indicaciones adicionales..."
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F", resize: "none" }} />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowForm(false)}
                style={{ border: "1.5px solid rgba(0,0,0,0.1)", color: "#6B6B6B", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl">Cancelar</button>
              <button onClick={() => setShowForm(false)}
                style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl text-white shadow">Generar Orden</button>
            </div>
          </div>
        </div>
      )}

      {/* Compare modal */}
      {showCompare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 560 }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Comparación de Recepción — OC-2025-040</h3>
              <button onClick={() => setShowCompare(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#FFF8F2" }}>
                  {["Insumo", "Solicitado", "Recibido", "Diferencia", "Observación"].map(h => (
                    <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "10px 12px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.item} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
                    <td style={{ padding: "10px 12px", color: "#2F2F2F", fontSize: "12px" }}>{row.item}</td>
                    <td style={{ padding: "10px 12px", color: "#6B6B6B", fontSize: "12px" }}>{row.requested}</td>
                    <td style={{ padding: "10px 12px", color: "#6B6B6B", fontSize: "12px" }}>{row.received}</td>
                    <td style={{ padding: "10px 12px", fontSize: "12px", fontWeight: 600, color: row.diff < 0 ? "#E05252" : "#22C55E" }}>
                      {row.diff === 0 ? "OK" : row.diff}
                    </td>
                    <td style={{ padding: "10px 12px", color: "#6B6B6B", fontSize: "11px" }}>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
