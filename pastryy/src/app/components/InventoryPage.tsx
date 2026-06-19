import { useState } from "react";
import { Plus, ArrowLeftRight, History, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const items = [
  { id: 1, product: "Harina de trigo", category: "Insumo", location: "Horno Central", stock: 12, minStock: 50, unit: "kg", lot: "L-2025-034", expiry: "30/09/2025", status: "bajo" },
  { id: 2, product: "Azúcar blanca", category: "Insumo", location: "Horno Central", stock: 45, minStock: 60, unit: "kg", lot: "L-2025-033", expiry: "31/12/2025", status: "bajo" },
  { id: 3, product: "Mantequilla sin sal", category: "Insumo", location: "Horno Central", stock: 28, minStock: 20, unit: "kg", lot: "L-2025-031", expiry: "20/06/2025", status: "proximo" },
  { id: 4, product: "Torta Floral Personalizada", category: "Producto Terminado", location: "Sucursal Norte", stock: 6, minStock: 5, unit: "u", lot: "L-2025-030", expiry: "14/06/2025", status: "proximo" },
  { id: 5, product: "Cajas de pastel", category: "Empaque", location: "Sucursal Centro", stock: 120, minStock: 50, unit: "u", lot: "L-2025-029", expiry: "—", status: "normal" },
  { id: 6, product: "Cupcakes decorados", category: "Producto Terminado", location: "Sucursal Sur", stock: 18, minStock: 20, unit: "u", lot: "L-2025-028", expiry: "13/06/2025", status: "proximo" },
  { id: 7, product: "Bases decorativas", category: "Decoración", location: "Horno Central", stock: 35, minStock: 20, unit: "u", lot: "L-2025-027", expiry: "—", status: "normal" },
  { id: 8, product: "Chocolate amargo", category: "Insumo", location: "Horno Central", stock: 8, minStock: 10, unit: "kg", lot: "L-2025-026", expiry: "30/08/2025", status: "bajo" },
];

const kpis = [
  { label: "Total productos", value: 8, color: "#B85C7A", bg: "#FCE7F3" },
  { label: "Stock crítico", value: 3, color: "#E05252", bg: "#FEE2E2" },
  { label: "Próximos a vencer", value: 3, color: "#F59E0B", bg: "#FEF9C3" },
  { label: "En tránsito", value: 2, color: "#3B82F6", bg: "#DBEAFE" },
];

export function InventoryPage() {
  const [showTransfer, setShowTransfer] = useState(false);
  const [locationFilter, setLocationFilter] = useState("Todos");
  const [categoryFilter, setCategoryFilter] = useState("Todos");

  const filtered = items.filter(it =>
    (locationFilter === "Todos" || it.location === locationFilter) &&
    (categoryFilter === "Todos" || it.category === categoryFilter)
  );

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3">
        {kpis.map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div style={{ background: c.bg, color: c.color, width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 700 }}>
              {c.value}
            </div>
            <span style={{ color: "#6B6B6B", fontSize: "12px" }}>{c.label}</span>
          </div>
        ))}
      </div>

      {/* Filters + actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)}
            style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
            <option>Todos</option>
            <option>Horno Central</option>
            <option>Sucursal Norte</option>
            <option>Sucursal Centro</option>
            <option>Sucursal Sur</option>
          </select>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
            style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
            <option>Todos</option>
            <option>Insumo</option>
            <option>Producto Terminado</option>
            <option>Empaque</option>
            <option>Decoración</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", color: "#6B6B6B", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg">
            <Plus className="w-3.5 h-3.5" /> Registrar Entrada
          </button>
          <button style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", color: "#6B6B6B", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg">
            <Plus className="w-3.5 h-3.5" /> Registrar Salida
          </button>
          <button onClick={() => setShowTransfer(true)}
            style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white shadow">
            <ArrowLeftRight className="w-3.5 h-3.5" /> Transferir
          </button>
          <button style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", color: "#6B6B6B", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg">
            <History className="w-3.5 h-3.5" /> Historial
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              {["Producto", "Categoría", "Ubicación", "Stock Actual", "Stock Mín.", "Unidad", "Lote", "Vencimiento", "Estado"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((it, i) => (
              <tr key={it.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{it.product}</td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ background: "#F0F0F0", color: "#6B6B6B", fontSize: "11px", padding: "2px 8px", borderRadius: 999 }}>{it.category}</span>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ background: "#F0F9F0", color: "#4B7A4D", fontSize: "11px", padding: "2px 8px", borderRadius: 999 }}>{it.location}</span>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ color: it.status === "bajo" ? "#E05252" : "#2F2F2F", fontSize: "13px", fontWeight: 700 }}>{it.stock}</span>
                </td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{it.minStock}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{it.unit}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "11px" }}>{it.lot}</td>
                <td style={{ padding: "12px 14px", color: it.expiry !== "—" ? "#F59E0B" : "#6B6B6B", fontSize: "12px", fontWeight: it.expiry !== "—" ? 600 : 400 }}>{it.expiry}</td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={it.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transfer modal */}
      {showTransfer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 480 }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Transferir entre Ubicaciones</h3>
              <button onClick={() => setShowTransfer(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Producto", type: "select", options: ["Harina de trigo", "Azúcar blanca", "Mantequilla"] },
                { label: "Cantidad", placeholder: "Ej: 20 kg" },
                { label: "Ubicación Origen", type: "select", options: ["Horno Central", "Sucursal Norte", "Sucursal Centro", "Sucursal Sur"] },
                { label: "Ubicación Destino", type: "select", options: ["Horno Central", "Sucursal Norte", "Sucursal Centro", "Sucursal Sur"] },
                { label: "Responsable", placeholder: "Nombre" },
                { label: "Fecha", type: "date" },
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
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Motivo</label>
                <input placeholder="Motivo de la transferencia"
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowTransfer(false)}
                style={{ border: "1.5px solid rgba(0,0,0,0.1)", color: "#6B6B6B", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl">Cancelar</button>
              <button onClick={() => setShowTransfer(false)}
                style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl text-white shadow">Confirmar Transferencia</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
