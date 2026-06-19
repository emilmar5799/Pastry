import {
  LayoutDashboard, Users, ShoppingCart, RefreshCw, Package,
  ChefHat, Truck, Calendar, Search, FileText, Shield, Settings,
  Cake, ChevronRight
} from "lucide-react";

const menuItems = [
  { id: "dashboard", label: "Inicio", icon: LayoutDashboard },
  { id: "suppliers", label: "Proveedores", icon: Users },
  { id: "purchases", label: "Compras", icon: ShoppingCart },
  { id: "replenishment", label: "Reabastecimiento", icon: RefreshCw },
  { id: "inventory", label: "Inventario", icon: Package },
  { id: "production", label: "Producción", icon: ChefHat },
  { id: "transport", label: "Transporte", icon: Truck },
  { id: "events", label: "Eventos", icon: Calendar },
  { id: "traceability", label: "Trazabilidad", icon: Search },
  { id: "reports", label: "Reportes", icon: FileText },
  { id: "users", label: "Usuarios y Roles", icon: Shield },
  { id: "settings", label: "Configuración", icon: Settings },
];

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside style={{ background: "#ffffff", borderRight: "1px solid rgba(184,92,122,0.12)" }}
      className="w-60 h-screen flex flex-col fixed left-0 top-0 z-40 shadow-sm">
      {/* Logo */}
      <div style={{ borderBottom: "1px solid rgba(184,92,122,0.12)" }} className="p-5 flex items-center gap-3">
        <div style={{ background: "linear-gradient(135deg, #B85C7A, #86A788)" }}
          className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md">
          <Cake className="w-5 h-5 text-white" />
        </div>
        <div>
          <div style={{ color: "#B85C7A", fontSize: "13px", fontWeight: 700, lineHeight: 1.2, fontFamily: "Inter, sans-serif" }}>
            SCM PastryFlora
          </div>
          <div style={{ color: "#6B6B6B", fontSize: "10px", fontFamily: "Inter, sans-serif" }}>
            Supply Chain System
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                background: active ? "linear-gradient(135deg, #B85C7A15, #B85C7A08)" : "transparent",
                color: active ? "#B85C7A" : "#6B6B6B",
                borderLeft: active ? "3px solid #B85C7A" : "3px solid transparent",
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: active ? 600 : 400,
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-all hover:bg-pink-50 hover:text-pink-700 text-left"
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight className="w-3 h-3" />}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(184,92,122,0.12)", background: "#FFF8F2" }}
        className="p-4">
        <div className="flex items-center gap-3">
          <div style={{ background: "linear-gradient(135deg, #B85C7A, #C97090)" }}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold">
            GA
          </div>
          <div>
            <div style={{ color: "#2F2F2F", fontSize: "12px", fontWeight: 600, fontFamily: "Inter, sans-serif" }}>
              Gloria Arias
            </div>
            <div style={{ color: "#6B6B6B", fontSize: "10px", fontFamily: "Inter, sans-serif" }}>
              Administradora
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
