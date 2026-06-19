import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, Legend
} from "recharts";
import { AlertTriangle, Package, ShoppingCart, Truck, Calendar, Star, RefreshCw, MapPin } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

const kpis = [
  { label: "Stock Crítico", value: "3", unit: "insumos", icon: AlertTriangle, color: "#E05252", bg: "#FEE2E2", trend: "↑ 2 más que ayer" },
  { label: "Compras Pendientes", value: "7", unit: "órdenes", icon: ShoppingCart, color: "#F59E0B", bg: "#FEF9C3", trend: "→ Sin cambio" },
  { label: "Reabastecimiento", value: "5", unit: "solicitudes", icon: RefreshCw, color: "#3B82F6", bg: "#DBEAFE", trend: "↓ 1 aprobada hoy" },
  { label: "Entregas de Hoy", value: "4", unit: "envíos", icon: Truck, color: "#86A788", bg: "#D1FAE5", trend: "↑ 2 en camino" },
  { label: "Eventos Próximos", value: "6", unit: "eventos", icon: Calendar, color: "#B85C7A", bg: "#FCE7F3", trend: "Próximo: sábado" },
  { label: "Cumpl. Proveedores", value: "91%", unit: "promedio", icon: Star, color: "#F59E0B", bg: "#FEF9C3", trend: "↑ 3% este mes" },
  { label: "Productos en Tránsito", value: "12", unit: "lotes", icon: Package, color: "#3B82F6", bg: "#DBEAFE", trend: "3 rutas activas" },
  { label: "Nivel de Inventario", value: "78%", unit: "capacidad", icon: MapPin, color: "#86A788", bg: "#D1FAE5", trend: "Horno Central 85%" },
];

const barData = [
  { name: "Torta Floral", value: 42 },
  { name: "Cupcakes", value: 38 },
  { name: "Cheesecake", value: 29 },
  { name: "Pastel Boda", value: 24 },
  { name: "Galletas Dec.", value: 21 },
  { name: "Macarons", value: 18 },
];

const pieData = [
  { name: "Entregado", value: 62 },
  { name: "En Camino", value: 18 },
  { name: "Pendiente", value: 12 },
  { name: "Retrasado", value: 8 },
];
const pieColors = ["#22C55E", "#3B82F6", "#F59E0B", "#E05252"];

const lineData = [
  { day: "Lun", demanda: 34, produccion: 30 },
  { day: "Mar", demanda: 42, produccion: 40 },
  { day: "Mié", demanda: 38, produccion: 35 },
  { day: "Jue", demanda: 55, produccion: 50 },
  { day: "Vie", demanda: 68, produccion: 60 },
  { day: "Sáb", demanda: 82, produccion: 78 },
  { day: "Dom", demanda: 45, produccion: 42 },
];

const alerts = [
  { id: 1, type: "Crítico", message: "Harina por debajo del stock mínimo (12 kg / mín 50 kg)", module: "Inventario", time: "Hace 15 min", status: "critico" },
  { id: 2, type: "Pendiente", message: "Pedido de Molino San Pedro pendiente de confirmación", module: "Compras", time: "Hace 1 h", status: "pendiente" },
  { id: 3, type: "En Proceso", message: "Entrega a Boda Salón Imperial en proceso — Ruta 3", module: "Transporte", time: "Hace 2 h", status: "en proceso" },
  { id: 4, type: "Retrasado", message: "Ruta a Sucursal Sur retrasada 45 min — Transportista Juan Pérez", module: "Transporte", time: "Hace 3 h", status: "retrasado" },
  { id: 5, type: "Pendiente", message: "Sucursal Norte con baja disponibilidad de cupcakes (8 unidades)", module: "Inventario", time: "Hace 4 h", status: "pendiente" },
];

export function DashboardPage() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif" }} className="space-y-5">
      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
              className="rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div style={{ background: kpi.bg, color: kpi.color }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span style={{ color: "#6B6B6B", fontSize: "10px" }}>{kpi.trend}</span>
              </div>
              <div style={{ color: "#2F2F2F", fontSize: "26px", fontWeight: 700, lineHeight: 1 }}>{kpi.value}</div>
              <div style={{ color: "#6B6B6B", fontSize: "11px" }}>{kpi.unit}</div>
              <div style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 500 }} className="mt-1">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Bar chart */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
          className="col-span-2 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Productos Más Despachados</h3>
              <p style={{ color: "#6B6B6B", fontSize: "11px" }}>Últimos 30 días — todas las ubicaciones</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDE8" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <YAxis tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Bar dataKey="value" fill="#B85C7A" radius={[4, 4, 0, 0]} name="Unidades" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
          className="rounded-xl p-5 shadow-sm">
          <div className="mb-4">
            <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Estado de Entregas</h3>
            <p style={{ color: "#6B6B6B", fontSize: "11px" }}>Distribución actual</p>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                dataKey="value" paddingAngle={3}>
                {pieData.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {pieData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div style={{ background: pieColors[i], width: 8, height: 8, borderRadius: "50%" }} />
                  <span style={{ color: "#6B6B6B", fontSize: "11px" }}>{item.name}</span>
                </div>
                <span style={{ color: "#2F2F2F", fontSize: "11px", fontWeight: 600 }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Line chart + Alerts */}
      <div className="grid grid-cols-3 gap-4">
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
          className="col-span-2 rounded-xl p-5 shadow-sm">
          <div className="mb-4">
            <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Tendencia Demanda vs Producción</h3>
            <p style={{ color: "#6B6B6B", fontSize: "11px" }}>Esta semana — unidades totales</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5EDE8" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <YAxis tick={{ fontSize: 11, fill: "#6B6B6B" }} />
              <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="demanda" stroke="#B85C7A" strokeWidth={2.5} dot={{ r: 3 }} name="Demanda" />
              <Line type="monotone" dataKey="produccion" stroke="#86A788" strokeWidth={2.5} dot={{ r: 3 }} name="Producción" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts table */}
        <div style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}
          className="rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 style={{ color: "#2F2F2F", fontSize: "14px", fontWeight: 600 }}>Alertas Recientes</h3>
            <span style={{ background: "#FEE2E2", color: "#DC2626", fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: 999 }}>
              {alerts.length} activas
            </span>
          </div>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.1)" }}
                className="rounded-lg p-3">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <StatusBadge status={alert.status} />
                  <span style={{ color: "#6B6B6B", fontSize: "10px" }}>{alert.time}</span>
                </div>
                <p style={{ color: "#2F2F2F", fontSize: "11px", lineHeight: 1.4 }}>{alert.message}</p>
                <span style={{ color: "#B85C7A", fontSize: "10px" }}>{alert.module}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
