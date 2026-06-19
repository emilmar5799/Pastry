import { useState } from "react";
import { Plus, Search, Filter, Star, Eye, Edit, Trash2, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const suppliers = [
  { id: 1, name: "Molino San Pedro", phone: "555-0101", email: "ventas@molinosanpedro.com", insumo: "Harina", status: "activo", lastPurchase: "10/06/2025", rating: 4.8, compliance: 96 },
  { id: 2, name: "Lácteos Del Valle", phone: "555-0202", email: "pedidos@lacteosdelvalle.com", insumo: "Mantequilla y Crema", status: "activo", lastPurchase: "08/06/2025", rating: 4.5, compliance: 88 },
  { id: 3, name: "DulceMix", phone: "555-0303", email: "info@dulcemix.com", insumo: "Azúcar y Decoraciones", status: "activo", lastPurchase: "05/06/2025", rating: 4.2, compliance: 82 },
  { id: 4, name: "Empaques Andinos", phone: "555-0404", email: "ventas@empaquesandinos.com", insumo: "Cajas y Empaques", status: "activo", lastPurchase: "03/06/2025", rating: 4.6, compliance: 91 },
  { id: 5, name: "ChocoImport", phone: "555-0505", email: "contacto@chocoimport.com", insumo: "Chocolate", status: "inactivo", lastPurchase: "15/05/2025", rating: 3.8, compliance: 74 },
  { id: 6, name: "FrutaFresca SA", phone: "555-0606", email: "frutas@frutafresca.com", insumo: "Frutilla y frutas", status: "activo", lastPurchase: "09/06/2025", rating: 4.4, compliance: 85 },
];

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className="w-3 h-3"
          style={{ color: s <= Math.round(value) ? "#F59E0B" : "#D1D5DB", fill: s <= Math.round(value) ? "#F59E0B" : "none" }} />
      ))}
      <span style={{ color: "#6B6B6B", fontSize: "11px", marginLeft: 3 }}>{value}</span>
    </div>
  );
}

export function SuppliersPage() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.insumo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)" }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg">
            <Search className="w-4 h-4" style={{ color: "#6B6B6B" }} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar proveedor..."
              style={{ background: "transparent", border: "none", outline: "none", color: "#2F2F2F", fontSize: "13px", width: 200, fontFamily: "Inter, sans-serif" }} />
          </div>
          <button style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", color: "#6B6B6B", fontSize: "13px" }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg">
            <Filter className="w-4 h-4" /> Filtrar
          </button>
          <select style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", color: "#6B6B6B", fontSize: "13px", padding: "8px 12px", borderRadius: 8, outline: "none", fontFamily: "Inter, sans-serif" }}>
            <option>Todos los estados</option>
            <option>Activo</option>
            <option>Inactivo</option>
          </select>
        </div>
        <button onClick={() => setShowForm(true)}
          style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
          <Plus className="w-4 h-4" /> Registrar Proveedor
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total proveedores", value: 6, color: "#B85C7A", bg: "#FCE7F3" },
          { label: "Proveedores activos", value: 5, color: "#22C55E", bg: "#DCFCE7" },
          { label: "Cumplimiento prom.", value: "86%", color: "#F59E0B", bg: "#FEF9C3" },
          { label: "Calificación prom.", value: "4.4", color: "#3B82F6", bg: "#DBEAFE" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
            className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color, fontSize: "22px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#6B6B6B", fontSize: "12px" }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
        className="rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              {["Proveedor", "Teléfono", "Correo", "Insumo Principal", "Estado", "Última Compra", "Calificación", "Cumplimiento", "Acciones"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }}>{s.name}</div>
                </td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{s.phone}</td>
                <td style={{ padding: "12px 14px", color: "#3B82F6", fontSize: "12px" }}>{s.email}</td>
                <td style={{ padding: "12px 14px" }}>
                  <span style={{ background: "#FFF0E9", color: "#B85C7A", fontSize: "11px", fontWeight: 500, padding: "2px 8px", borderRadius: 999 }}>
                    {s.insumo}
                  </span>
                </td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={s.status} /></td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{s.lastPurchase}</td>
                <td style={{ padding: "12px 14px" }}><StarRating value={s.rating} /></td>
                <td style={{ padding: "12px 14px" }}>
                  <div className="flex items-center gap-2">
                    <div style={{ background: "#F3F4F6", borderRadius: 999, height: 6, width: 60, overflow: "hidden" }}>
                      <div style={{ background: s.compliance >= 90 ? "#22C55E" : s.compliance >= 80 ? "#F59E0B" : "#E05252", width: `${s.compliance}%`, height: "100%" }} />
                    </div>
                    <span style={{ color: "#2F2F2F", fontSize: "11px", fontWeight: 600 }}>{s.compliance}%</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <div className="flex items-center gap-1">
                    <button style={{ color: "#3B82F6" }} className="p-1 rounded hover:bg-blue-50"><Eye className="w-3.5 h-3.5" /></button>
                    <button style={{ color: "#F59E0B" }} className="p-1 rounded hover:bg-yellow-50"><Edit className="w-3.5 h-3.5" /></button>
                    <button style={{ color: "#E05252" }} className="p-1 rounded hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 520, maxHeight: "90vh", overflow: "auto" }}
            className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Registrar Proveedor</h3>
              <button onClick={() => setShowForm(false)} style={{ color: "#6B6B6B" }}><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Nombre del proveedor", placeholder: "Ej: Molino San Pedro" },
                { label: "Contacto", placeholder: "Nombre del contacto" },
                { label: "Teléfono", placeholder: "555-0000" },
                { label: "Correo electrónico", placeholder: "email@proveedor.com" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">{f.label}</label>
                  <input placeholder={f.placeholder}
                    style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
                </div>
              ))}
              <div className="col-span-2">
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Dirección</label>
                <input placeholder="Dirección completa"
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
              </div>
              <div className="col-span-2">
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Insumos que provee</label>
                <input placeholder="Ej: Harina, azúcar, chocolate"
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
              </div>
              <div>
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Estado</label>
                <select style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
                  <option>Activo</option>
                  <option>Inactivo</option>
                </select>
              </div>
              <div className="col-span-2">
                <label style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600 }} className="block mb-1">Observaciones</label>
                <textarea rows={3} placeholder="Observaciones del proveedor..."
                  style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F", resize: "none" }} />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowForm(false)}
                style={{ border: "1.5px solid rgba(0,0,0,0.1)", color: "#6B6B6B", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl">Cancelar</button>
              <button onClick={() => setShowForm(false)}
                style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontFamily: "Inter, sans-serif" }}
                className="flex-1 py-2.5 rounded-xl text-white shadow">Guardar Proveedor</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
