interface StatusBadgeProps {
  status: string;
}

const statusConfig: Record<string, { bg: string; color: string; label: string }> = {
  // Delivery / Transport
  entregado: { bg: "#DCFCE7", color: "#16A34A", label: "Entregado" },
  activo: { bg: "#DCFCE7", color: "#16A34A", label: "Activo" },
  terminado: { bg: "#DCFCE7", color: "#16A34A", label: "Terminado" },
  confirmado: { bg: "#DCFCE7", color: "#16A34A", label: "Confirmado" },
  recibida: { bg: "#DCFCE7", color: "#16A34A", label: "Recibida" },
  aprobado: { bg: "#DCFCE7", color: "#16A34A", label: "Aprobado" },
  cerrado: { bg: "#DCFCE7", color: "#16A34A", label: "Cerrado" },
  // Pending
  pendiente: { bg: "#FEF9C3", color: "#CA8A04", label: "Pendiente" },
  programado: { bg: "#FEF9C3", color: "#CA8A04", label: "Programado" },
  generada: { bg: "#FEF9C3", color: "#CA8A04", label: "Generada" },
  solicitado: { bg: "#FEF9C3", color: "#CA8A04", label: "Solicitado" },
  enviada: { bg: "#FEF9C3", color: "#CA8A04", label: "Enviada" },
  revisada: { bg: "#FEF9C3", color: "#CA8A04", label: "Revisada" },
  // Critical
  retrasado: { bg: "#FEE2E2", color: "#DC2626", label: "Retrasado" },
  cancelado: { bg: "#FEE2E2", color: "#DC2626", label: "Cancelado" },
  rechazada: { bg: "#FEE2E2", color: "#DC2626", label: "Rechazada" },
  critico: { bg: "#FEE2E2", color: "#DC2626", label: "Crítico" },
  // Process
  "en proceso": { bg: "#DBEAFE", color: "#2563EB", label: "En Proceso" },
  "en camino": { bg: "#DBEAFE", color: "#2563EB", label: "En Camino" },
  "en produccion": { bg: "#DBEAFE", color: "#2563EB", label: "En Producción" },
  despachado: { bg: "#DBEAFE", color: "#2563EB", label: "Despachado" },
  confirmada: { bg: "#DCFCE7", color: "#16A34A", label: "Confirmada" },
  "convertida en compra": { bg: "#EDE9FE", color: "#7C3AED", label: "Convertida en Compra" },
  inactivo: { bg: "#F3F4F6", color: "#6B7280", label: "Inactivo" },
  normal: { bg: "#DCFCE7", color: "#16A34A", label: "Normal" },
  bajo: { bg: "#FEE2E2", color: "#DC2626", label: "Bajo" },
  proximo: { bg: "#FEF9C3", color: "#CA8A04", label: "Próximo a Vencer" },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const key = status.toLowerCase();
  const config = statusConfig[key] || { bg: "#F3F4F6", color: "#6B7280", label: status };
  return (
    <span style={{
      background: config.bg,
      color: config.color,
      fontSize: "11px",
      fontWeight: 600,
      padding: "2px 8px",
      borderRadius: "9999px",
      fontFamily: "Inter, sans-serif",
      whiteSpace: "nowrap",
    }}>
      {config.label}
    </span>
  );
}
