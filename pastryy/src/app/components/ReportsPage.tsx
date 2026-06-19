import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer
} from "recharts";
import { Download, Printer, FileSpreadsheet } from "lucide-react";

const stockData = [
  { name: "Horno Central", value: 68 },
  { name: "Suc. Norte", value: 45 },
  { name: "Suc. Centro", value: 72 },
  { name: "Suc. Sur", value: 38 },
];

const providerPerf = [
  { name: "Molino S.P.", compliance: 96 },
  { name: "Lácteos V.", compliance: 88 },
  { name: "DulceMix", compliance: 82 },
  { name: "Empaques A.", compliance: 91 },
  { name: "FrutaFresca", compliance: 85 },
];

const rotationData = [
  { name: "Torta Floral", units: 42 },
  { name: "Cupcakes", units: 38 },
  { name: "Cheesecake", units: 29 },
  { name: "Pastel Boda", units: 24 },
  { name: "Galletas", units: 21 },
];

const requestData = [
  { name: "Aprobadas", value: 28 },
  { name: "Rechazadas", value: 6 },
  { name: "Pendientes", value: 4 },
];
const reqColors = ["#22C55E", "#E05252", "#F59E0B"];

export function ReportsPage() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-4">
      {/* Filters */}
      <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <label style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600 }} className="block mb-1">Fecha inicio</label>
            <input type="date" defaultValue="2025-06-01"
              style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "6px 10px", fontSize: "12px", outline: "none", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
          </div>
          <div>
            <label style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600 }} className="block mb-1">Fecha fin</label>
            <input type="date" defaultValue="2025-06-12"
              style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "6px 10px", fontSize: "12px", outline: "none", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }} />
          </div>
          {[
            { label: "Ubicación", options: ["Todas", "Horno Central", "Sucursal Norte", "Sucursal Centro", "Sucursal Sur"] },
            { label: "Proveedor", options: ["Todos", "Molino San Pedro", "Lácteos Del Valle", "DulceMix"] },
            { label: "Tipo de reporte", options: ["Todos los módulos", "Stock", "Proveedores", "Logística"] },
          ].map(f => (
            <div key={f.label}>
              <label style={{ color: "#6B6B6B", fontSize: "11px", fontWeight: 600 }} className="block mb-1">{f.label}</label>
              <select style={{ background: "#FFF8F2", border: "1.5px solid rgba(184,92,122,0.25)", borderRadius: 8, padding: "6px 10px", fontSize: "12px", outline: "none", fontFamily: "Inter, sans-serif", color: "#2F2F2F" }}>
                {f.options.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
          <div className="flex items-end gap-2" style={{ marginTop: 4 }}>
            <button style={{ background: "#E05252", color: "#ffffff", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg">
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
            <button style={{ background: "#22C55E", color: "#ffffff", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg">
              <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
            </button>
            <button style={{ background: "#6B6B6B", color: "#ffffff", fontSize: "12px", fontFamily: "Inter, sans-serif" }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg">
              <Printer className="w-3.5 h-3.5" /> Imprimir
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Pedidos entregados", value: "84", sub: "de 91 totales", color: "#22C55E" },
          { label: "Tiempo prom. entrega", value: "2.4 h", sub: "este mes", color: "#3B82F6" },
          { label: "Costo logístico total", value: "S/. 1,230", sub: "en eventos", color: "#B85C7A" },
          { label: "Rendimiento horno", value: "87%", sub: "capacidad utilizada", color: "#86A788" },
        ].map(c => (
          <div key={c.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-4 shadow-sm">
            <div style={{ color: c.color, fontSize: "24px", fontWeight: 700 }}>{c.value}</div>
            <div style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 500 }}>{c.label}</div>
            <div style={{ color: "#6B6B6B", fontSize: "11px" }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-2 gap-4">
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <h3 style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600, marginBottom: 4 }}>Stock Actual por Almacén (%)</h3>
          <p style={{ color: "#6B6B6B", fontSize: "11px", marginBottom: 12 }}>Porcentaje de capacidad ocupada</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={stockData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDE8" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Bar dataKey="value" fill="#B85C7A" radius={[4, 4, 0, 0]} name="Stock %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <h3 style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600, marginBottom: 4 }}>Cumplimiento de Proveedores (%)</h3>
          <p style={{ color: "#6B6B6B", fontSize: "11px", marginBottom: 12 }}>Puntualidad y calidad de entregas</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={providerPerf} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDE8" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Bar dataKey="compliance" fill="#86A788" radius={[4, 4, 0, 0]} name="Cumplimiento %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-3 gap-4">
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="col-span-2 rounded-xl p-5 shadow-sm">
          <h3 style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600, marginBottom: 4 }}>Productos con Mayor Rotación</h3>
          <p style={{ color: "#6B6B6B", fontSize: "11px", marginBottom: 12 }}>Unidades despachadas este mes</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={rotationData} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDE8" />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: "#6B6B6B" }} width={90} />
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Bar dataKey="units" fill="#B85C7A" radius={[0, 4, 4, 0]} name="Unidades" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }} className="rounded-xl p-5 shadow-sm">
          <h3 style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 600, marginBottom: 4 }}>Solicitudes Aprobadas vs Rechazadas</h3>
          <p style={{ color: "#6B6B6B", fontSize: "11px", marginBottom: 8 }}>Este mes</p>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={requestData} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value" paddingAngle={3}>
                {requestData.map((_, i) => <Cell key={i} fill={reqColors[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {requestData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div style={{ background: reqColors[i], width: 8, height: 8, borderRadius: "50%" }} />
                  <span style={{ color: "#6B6B6B", fontSize: "11px" }}>{item.name}</span>
                </div>
                <span style={{ color: "#2F2F2F", fontSize: "11px", fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
