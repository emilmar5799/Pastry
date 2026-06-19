import { useState } from "react";
import { Plus, Eye, X } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const events = [
  { id: "EV-2025-010", name: "Boda Salón Imperial", client: "Sr. García & Sra. López", date: "14/06/2025", location: "Salón Imperial — Av. Las Flores 320", mainProduct: "Pastel de Boda (2 pisos)", prodStatus: "despachado", transStatus: "en camino", responsible: "Ana Torres" },
  { id: "EV-2025-009", name: "Cumpleaños Infantil", client: "Familia Rodríguez", date: "15/06/2025", location: "Jr. Los Pinos 145 — Miraflores", mainProduct: "Torta Floral + Cupcakes", prodStatus: "terminado", transStatus: "programado", responsible: "Carlos Ramos" },
  { id: "EV-2025-008", name: "Evento Corporativo Finanzas", client: "Banco Continental", date: "18/06/2025", location: "Torre Corporativa Piso 14", mainProduct: "Galletas + Macarons (250u)", prodStatus: "en produccion", transStatus: "pendiente", responsible: "Ana Torres" },
  { id: "EV-2025-007", name: "Pedido Especial Torta Floral", client: "Sra. Milagros Huanca", date: "13/06/2025", location: "Domicilio — Calle Sol 89", mainProduct: "Torta Floral Personalizada", prodStatus: "despachado", transStatus: "en camino", responsible: "Pedro Salinas" },
  { id: "EV-2025-006", name: "Aniversario Empresa Textil", client: "Textiles Andinos SAC", date: "20/06/2025", location: "Local Comercial — Av. Industria 560", mainProduct: "Pastel + Cupcakes (120u)", prodStatus: "programado", transStatus: "pendiente", responsible: "Ana Torres" },
];

const eventDetail = {
  client: { name: "Sr. García & Sra. López", phone: "555-1234", email: "garcia.lopez@correo.com" },
  products: [
    { name: "Pastel de boda 2 pisos", qty: 1, inputs: "Harina 4kg, Mantequilla 2kg, Fondant 2kg" },
    { name: "Cupcakes decorados", qty: 50, inputs: "Harina 2kg, Azúcar 1.5kg" },
  ],
  route: "Horno Central → Av. Javier Prado → Av. Las Flores 320 — Est. 45 min",
  assembler: "Roberto Quispe",
  notes: "Monograma G&L en el pastel principal. Flores de azúcar en tonos rosados.",
  confirmation: "Pendiente de firma digital del cliente",
};

export function EventsPage() {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-6 gap-3">
        {[
          { label: "Total eventos", value: 5 },
          { label: "Solicitados", value: 0, color: "#F59E0B" },
          { label: "Aprobados", value: 1, color: "#3B82F6" },
          { label: "En Producción", value: 1, color: "#3B82F6" },
          { label: "Despachados", value: 2, color: "#B85C7A" },
          { label: "Entregados", value: 1, color: "#22C55E" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color || "#2F2F2F", fontSize: "22px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#6B6B6B", fontSize: "11px" }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Eventos y Pedidos Especiales</div>
        <button style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow">
          <Plus className="w-4 h-4" /> Nuevo Evento
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FFF8F2", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              {["Evento", "Cliente", "Fecha", "Lugar", "Producto Principal", "Prod.", "Transporte", "Responsable", "Acción"].map(h => (
                <th key={h} style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600, textAlign: "left", padding: "12px 14px", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {events.map((ev, i) => (
              <tr key={ev.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)", background: i % 2 === 0 ? "#ffffff" : "#FFFBF8" }}>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ color: "#B85C7A", fontSize: "11px", fontWeight: 600 }}>{ev.id}</div>
                  <div style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{ev.name}</div>
                </td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{ev.client}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{ev.date}</td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "11px", maxWidth: 160 }}>{ev.location}</td>
                <td style={{ padding: "12px 14px", color: "#2F2F2F", fontSize: "12px" }}>{ev.mainProduct}</td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={ev.prodStatus} /></td>
                <td style={{ padding: "12px 14px" }}><StatusBadge status={ev.transStatus} /></td>
                <td style={{ padding: "12px 14px", color: "#6B6B6B", fontSize: "12px" }}>{ev.responsible}</td>
                <td style={{ padding: "12px 14px" }}>
                  <button onClick={() => setShowDetail(true)} style={{ color: "#3B82F6" }} className="p-1 rounded hover:bg-blue-50">
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div style={{ background: "#ffffff", width: 560, maxHeight: "90vh", overflow: "auto" }} className="rounded-2xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 700 }}>Detalle — Boda Salón Imperial (EV-2025-010)</h3>
              <button onClick={() => setShowDetail(false)}><X className="w-5 h-5" style={{ color: "#6B6B6B" }} /></button>
            </div>
            {/* Client info */}
            <div style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.15)" }} className="rounded-xl p-4 mb-4">
              <div style={{ color: "#B85C7A", fontSize: "12px", fontWeight: 600, marginBottom: 8 }}>INFORMACIÓN DEL CLIENTE</div>
              <div className="grid grid-cols-3 gap-2">
                <div><span style={{ color: "#6B6B6B", fontSize: "11px" }}>Nombre</span><br /><span style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 500 }}>{eventDetail.client.name}</span></div>
                <div><span style={{ color: "#6B6B6B", fontSize: "11px" }}>Teléfono</span><br /><span style={{ color: "#2F2F2F", fontSize: "12px" }}>{eventDetail.client.phone}</span></div>
                <div><span style={{ color: "#6B6B6B", fontSize: "11px" }}>Correo</span><br /><span style={{ color: "#2F2F2F", fontSize: "12px" }}>{eventDetail.client.email}</span></div>
              </div>
            </div>
            {/* Products */}
            <div style={{ background: "#F0F9F0", border: "1px solid rgba(134,167,136,0.3)" }} className="rounded-xl p-4 mb-4">
              <div style={{ color: "#4B7A4D", fontSize: "12px", fontWeight: 600, marginBottom: 8 }}>PRODUCTOS SOLICITADOS</div>
              {eventDetail.products.map(p => (
                <div key={p.name} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }} className="pb-2 mb-2">
                  <div style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>{p.name} — {p.qty} u</div>
                  <div style={{ color: "#6B6B6B", fontSize: "11px" }}>Insumos: {p.inputs}</div>
                </div>
              ))}
            </div>
            {/* Route + details */}
            <div className="space-y-3">
              <div style={{ background: "#DBEAFE", borderRadius: 10, padding: "10px 14px" }}>
                <span style={{ color: "#1D4ED8", fontSize: "11px", fontWeight: 600 }}>RUTA DE ENTREGA: </span>
                <span style={{ color: "#2F2F2F", fontSize: "12px" }}>{eventDetail.route}</span>
              </div>
              <div style={{ background: "#FFF8F2", borderRadius: 10, padding: "10px 14px" }}>
                <span style={{ color: "#B85C7A", fontSize: "11px", fontWeight: 600 }}>RESPONSABLE ARMADO: </span>
                <span style={{ color: "#2F2F2F", fontSize: "12px" }}>{eventDetail.assembler}</span>
              </div>
              <div style={{ background: "#FFF8F2", borderRadius: 10, padding: "10px 14px" }}>
                <span style={{ color: "#B85C7A", fontSize: "11px", fontWeight: 600 }}>OBSERVACIONES: </span>
                <span style={{ color: "#2F2F2F", fontSize: "12px" }}>{eventDetail.notes}</span>
              </div>
              <div style={{ background: "#FEF9C3", borderRadius: 10, padding: "10px 14px" }}>
                <span style={{ color: "#CA8A04", fontSize: "11px", fontWeight: 600 }}>CONFIRMACIÓN: </span>
                <span style={{ color: "#2F2F2F", fontSize: "12px" }}>{eventDetail.confirmation}</span>
              </div>
            </div>
            <button onClick={() => setShowDetail(false)}
              style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontFamily: "Inter, sans-serif", marginTop: 16 }}
              className="w-full py-2.5 rounded-xl text-white shadow">Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
