type Status = "PENDING" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";

const CONFIG: Record<Status, { label: string; color: string; bg: string }> = {
  PENDING:   { label: "Pendiente",   color: "#E07A30", bg: "#E07A3018" },
  PREPARING: { label: "Preparando",  color: "#F5C842", bg: "#F5C84218" },
  READY:     { label: "Listo 🔔",    color: "#4CAF72", bg: "#4CAF7218" },
  DELIVERED: { label: "Entregado",   color: "#8A8676", bg: "#8A867618" },
  CANCELLED: { label: "Cancelado",   color: "#E05252", bg: "#E0525218" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const c = CONFIG[status];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "0.25rem 0.65rem",
        borderRadius: 6,
        fontSize: "0.75rem",
        fontWeight: 700,
        letterSpacing: "0.04em",
        color: c.color,
        background: c.bg,
        border: `1px solid ${c.color}30`,
        textTransform: "uppercase",
      }}
    >
      {c.label}
    </span>
  );
}