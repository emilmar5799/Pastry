import { Bell, Search, ChevronDown } from "lucide-react";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: "Dashboard General", subtitle: "Resumen ejecutivo de la cadena de suministro" },
  suppliers: { title: "Gestión de Proveedores", subtitle: "Control y evaluación de proveedores" },
  purchases: { title: "Órdenes de Compra", subtitle: "Gestión de compras e insumos" },
  replenishment: { title: "Reabastecimiento", subtitle: "Solicitudes de abastecimiento automáticas y manuales" },
  inventory: { title: "Inventario Multiubicación", subtitle: "Control de stock en todas las ubicaciones" },
  production: { title: "Producción", subtitle: "Órdenes de producción e insumos" },
  transport: { title: "Transporte y Logística", subtitle: "Rutas, transportistas y entregas" },
  events: { title: "Eventos y Pedidos Especiales", subtitle: "Gestión de eventos y pedidos especiales" },
  traceability: { title: "Trazabilidad", subtitle: "Rastreo completo de productos y lotes" },
  reports: { title: "Reportes SCM", subtitle: "Análisis gerencial e indicadores de desempeño" },
  users: { title: "Usuarios y Roles", subtitle: "Control de acceso y permisos del sistema" },
  settings: { title: "Configuración y Seguridad", subtitle: "Parámetros del sistema y auditoría" },
};

interface HeaderProps {
  currentPage: string;
}

export function Header({ currentPage }: HeaderProps) {
  const info = pageTitles[currentPage] || pageTitles.dashboard;
  return (
    <header style={{
      background: "#ffffff",
      borderBottom: "1px solid rgba(184,92,122,0.12)",
      fontFamily: "Inter, sans-serif"
    }}
      className="h-16 flex items-center justify-between px-6 fixed top-0 right-0 left-60 z-30 shadow-sm">
      <div>
        <h1 style={{ color: "#2F2F2F", fontSize: "16px", fontWeight: 600, lineHeight: 1.2 }}>
          {info.title}
        </h1>
        <p style={{ color: "#6B6B6B", fontSize: "12px" }}>{info.subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {/* Search */}
        <div style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.2)" }}
          className="flex items-center gap-2 px-3 py-2 rounded-lg">
          <Search className="w-4 h-4" style={{ color: "#6B6B6B" }} />
          <input
            placeholder="Buscar..."
            style={{
              background: "transparent", border: "none", outline: "none",
              color: "#2F2F2F", fontSize: "13px", width: "160px",
              fontFamily: "Inter, sans-serif"
            }}
          />
        </div>
        {/* Notifications */}
        <button style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.2)" }}
          className="relative w-9 h-9 rounded-lg flex items-center justify-center">
          <Bell className="w-4 h-4" style={{ color: "#6B6B6B" }} />
          <span style={{ background: "#B85C7A" }}
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white"
            css={{ fontSize: "9px" }}>
            <span style={{ fontSize: "9px" }}>5</span>
          </span>
        </button>
        {/* Profile */}
        <button style={{ background: "#FFF8F2", border: "1px solid rgba(184,92,122,0.2)" }}
          className="flex items-center gap-2 px-3 py-2 rounded-lg">
          <div style={{ background: "linear-gradient(135deg, #B85C7A, #C97090)" }}
            className="w-6 h-6 rounded-full flex items-center justify-center text-white"
            css={{ fontSize: "10px" }}>
            <span style={{ fontSize: "10px", fontWeight: 700 }}>GA</span>
          </div>
          <span style={{ color: "#2F2F2F", fontSize: "13px", fontWeight: 500 }}>Gloria A.</span>
          <ChevronDown className="w-3 h-3" style={{ color: "#6B6B6B" }} />
        </button>
      </div>
    </header>
  );
}
