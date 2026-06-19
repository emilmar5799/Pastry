import { useState } from "react";
import { CheckCircle, XCircle, ShoppingCart, Eye, RefreshCw } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const requests = [
  { id: "SR-2025-018", product: "Harina de trigo", location: "Horno Central", stock: 12, minStock: 50, suggested: 100, responsible: "Sistema Auto", status: "generada", date: "11/06/2025" },
  { id: "SR-2025-017", product: "Mantequilla sin sal", location: "Sucursal Norte", stock: 5, minStock: 15, suggested: 25, responsible: "Ana Torres", status: "aprobado", date: "10/06/2025" },
  { id: "SR-2025-016", product: "Azúcar blanca", location: "Horno Central", stock: 20, minStock: 60, suggested: 80, responsible: "Sistema Auto", status: "revisada", date: "09/06/2025" },
  { id: "SR-2025-015", product: "Cajas de pastel", location: "Sucursal Sur", stock: 15, minStock: 50, suggested: 100, responsible: "Luis Mamani", status: "convertida en compra", date: "08/06/2025" },
  { id: "SR-2025-014", product: "Chocolate amargo", location: "Horno Central", stock: 2, minStock: 10, suggested: 20, responsible: "Sistema Auto", status: "rechazada", date: "07/06/2025" },
  { id: "SR-2025-013", product: "Crema de leche", location: "Sucursal Centro", stock: 8, minStock: 20, suggested: 30, responsible: "Ana Torres", status: "generada", date: "06/06/2025" },
];

export function ReplenishmentPage() {
  const [items] = useState(requests);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Info banner */}
      <div style={{ background: "linear-gradient(135deg, #FFF0E9, #FCE7F3)", border: "1px solid rgba(184,92,122,0.2)" }}
        className="rounded-xl p-4 flex items-start gap-3">
        <RefreshCw className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#B85C7A" }} />
        <div>
          <p style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }}>Detección automática de stock bajo</p>
          <p style={{ color: "#6B6B6B", fontSize: "12px" }}>
            El SCM monitorea el inventario en tiempo real. Cuando un insumo cae por debajo del stock mínimo,
            se genera automáticamente una solicitud de reabastecimiento para revisión del equipo de compras.
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-5 gap-3">
        {[
          { label: "Generadas", value: 2, color: "#F59E0B", bg: "#FEF9C3" },
          { label: "En Revisión", value: 1, color: "#3B82F6", bg: "#DBEAFE" },
          { label: "Aprobadas", value: 1, color: "#22C55E", bg: "#DCFCE7" },
          { label: "Rechazadas", value: 1, color: "#E05252", bg: "#FEE2E2" },
          { label: "En Compras", value: 1, color: "#7C3AED", bg: "#EDE9FE" },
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
              {["Código", "Producto / Insumo", "Ubicación", "Stock Actual", "Stock Mínimo", "Sugerido", "Responsable", "Estado", "Fecha", "Acciones"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                <td style={{ padding: "12px 14px", color: "#B85C7A", fontSize: "13px", fontWeight: 600 }}>{r.id}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{r.product}</td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ background: "#F0F9F0", color: "#4B7A4D", fontSize: "11px", fontWeight: 500, padding: "2px 8px", borderRadius: 999 }}>{r.location}</span>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ color: r.stock < r.minStock ? "#E05252" : "#22C55E", fontSize: "13px", fontWeight: 700 }}>{r.stock}</span>
                </td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{r.minStock}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }}>{r.suggested}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{r.responsible}</td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={r.status} /></td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{r.date}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div className="flex items-center gap-1">
                    <button title="Ver detalle" style={{ color: "#3B82F6" }} className="p-1 rounded hover:bg-blue-50"><Eye className="w-3.5 h-3.5" /></button>
                    <button title="Aprobar" style={{ color: "#22C55E" }} className="p-1 rounded hover:bg-green-50"><CheckCircle className="w-3.5 h-3.5" /></button>
                    <button title="Rechazar" style={{ color: "#E05252" }} className="p-1 rounded hover:bg-red-50"><XCircle className="w-3.5 h-3.5" /></button>
                    <button title="Convertir a OC" style={{ color: "#7C3AED" }} className="p-1 rounded hover:bg-purple-50"><ShoppingCart className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
