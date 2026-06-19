import { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";

const traceSteps = [
  { step: "Compra de Insumos", date: "01/06/2025", responsible: "María Condori", location: "Molino San Pedro", status: "Completado", note: "OC-2025-041 confirmada — 100 kg harina" },
  { step: "Recepción de Insumos", date: "03/06/2025", responsible: "Carlos Ramos", location: "Horno Central — Almacén A", status: "Completado", note: "98 kg recibidos. 2 kg rechazados por humedad" },
  { step: "Ingreso a Inventario", date: "03/06/2025", responsible: "Carlos Ramos", location: "Horno Central — Almacén A", status: "Completado", note: "Lote L-2025-034 registrado en sistema" },
  { step: "Producción", date: "10/06/2025", responsible: "Ana Torres", location: "Horno Central — Área Producción", status: "Completado", note: "OP-2025-022: 3 unidades Torta Floral elaboradas" },
  { step: "Lote Terminado", date: "11/06/2025", responsible: "Roberto Quispe", location: "Horno Central — Área Enfriamiento", status: "Completado", note: "Lote L-2025-035 registrado. 3/3 unidades OK" },
  { step: "Despacho", date: "12/06/2025", responsible: "Pedro Salinas", location: "Horno Central — Área Despacho", status: "Completado", note: "Traslado TR-2025-034 generado hacia Salón Imperial" },
  { step: "Transporte", date: "12/06/2025", responsible: "Transporte Rápido Express", location: "En ruta — Av. Las Flores", status: "En Proceso", note: "ETA 10:30. Temperatura controlada verificada" },
  { step: "Recepción en Evento", date: "—", responsible: "—", location: "Salón Imperial — Av. Las Flores 320", status: "Pendiente", note: "Pendiente firma de recepción del cliente" },
  { step: "Confirmación Final", date: "—", responsible: "—", location: "—", status: "Pendiente", note: "Pendiente confirmación del coordinador del evento" },
];

const statusColor: Record<string, { bg: string; color: string }> = {
  "Completado": { bg: "#DCFCE7", color: "#16A34A" },
  "En Proceso": { bg: "#DBEAFE", color: "#2563EB" },
  "Pendiente": { bg: "#F3F4F6", color: "#6B7280" },
};

export function TraceabilityPage() {
  const [query, setQuery] = useState("L-2025-035");
  const [searched, setSearched] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-5">
      {/* Search bar */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
        <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600, marginBottom: 12 }}>Buscar Trazabilidad</h3>
        <div className="grid grid-cols-4 gap-3 mb-4">
          {["Código de Lote", "Código de Producto", "Código de Evento", "Código de Traslado"].map(label => (
            <div key={label}>
              <label style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600 }} className="block mb-1">{label}</label>
              <input
                value={label === "Código de Lote" ? query : ""}
                onChange={label === "Código de Lote" ? e => setQuery(e.target.value) : undefined}
                placeholder={label === "Código de Lote" ? "Ej: L-2025-035" : label === "Código de Evento" ? "Ej: EV-2025-010" : "Ej: TR-2025-034"}
                style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "8px 12px", fontSize: "13px", outline: "none", width: "100%", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
            </div>
          ))}
        </div>
        <button onClick={() => setSearched(true)}
          style={{ background: "linear-gradient(135deg, #B85C7A, #8B3A58)", fontSize: "13px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}
          className="flex items-center gap-2 px-5 py-2 rounded-lg text-white shadow">
          <Search className="w-4 h-4" /> Rastrear
        </button>
      </div>

      {/* Result */}
      {searched && (
        <>
          <div style={{ background: "linear-gradient(135deg, #FFF0E9, #FCE7F3)", border: "1px solid rgba(184,92,122,0.2)" }}
            className="rounded-xl p-4">
            <div className="flex items-start justify-between">
              <div>
                <div style={{ color: "#B85C7A", fontSize: "11px", fontWeight: 600 }}>RESULTADO DE BÚSQUEDA</div>
                <div style={{ color: "#2F2F2F", fontSize: "15px", fontWeight: 700 }}>Lote L-2025-035 — Torta Floral Personalizada</div>
                <div style={{ color: "#6B6B6B", fontSize: "12px" }}>
                  Producción OP-2025-022 · Evento EV-2025-010 · Traslado TR-2025-034
                </div>
              </div>
              <span style={{ background: "#DBEAFE", color: "#2563EB", fontSize: "12px", fontWeight: 700, padding: "4px 12px", borderRadius: 999 }}>
                En Tránsito
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl shadow-sm overflow-hidden">
            <div style={{ background: "#FFF8F2", padding: "14px 20px", borderBottom: "1px solid rgba(184,92,122,0.1)" }}>
              <span style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Línea de Trazabilidad Completa</span>
            </div>
            <div className="p-4 space-y-2">
              {traceSteps.map((step, idx) => {
                const sc = statusColor[step.status] || statusColor["Pendiente"];
                const isOpen = expanded === idx;
                return (
                  <div key={idx}>
                    <button
                      onClick={() => setExpanded(isOpen ? null : idx)}
                      className="w-full flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-pink-50 text-left"
                      style={{ border: "1px solid rgba(0,0,0,0.05)" }}>
                      {/* Step indicator */}
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                        background: step.status === "Completado" ? "#86A788" : step.status === "En Proceso" ? "#3B82F6" : "#E5E7EB",
                        color: step.status !== "Pendiente" ? "#ffffff" : "#9CA3AF",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "12px", fontWeight: 700
                      }}>
                        {idx + 1}
                      </div>
                      {/* Connector line */}
                      <div style={{ flex: 1 }}>
                        <div className="flex items-center justify-between">
                          <span style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600 }}>{step.step}</span>
                          <span style={{ background: sc.bg, color: sc.color, fontSize: "11px", fontWeight: 600, padding: "2px 8px", borderRadius: 999 }}>
                            {step.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-0.5">
                          <span style={{ color: "#6B6B6B", fontSize: "11px" }}>📅 {step.date}</span>
                          <span style={{ color: "#6B6B6B", fontSize: "11px" }}>👤 {step.responsible}</span>
                          <span style={{ color: "#6B6B6B", fontSize: "11px" }}>📍 {step.location}</span>
                        </div>
                      </div>
                      {isOpen ? <ChevronUp className="w-4 h-4" style={{ color: "#6B6B6B", flexShrink: 0 }} /> : <ChevronDown className="w-4 h-4" style={{ color: "#6B6B6B", flexShrink: 0 }} />}
                    </button>
                    {isOpen && (
                      <div style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.15)", marginLeft: 44, marginTop: 4 }}
                        className="rounded-xl p-3">
                        <span style={{ color: "#B85C7A", fontSize: "11px", fontWeight: 600 }}>Observación: </span>
                        <span style={{ color: "#2F2F2F", fontSize: "12px" }}>{step.note}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
