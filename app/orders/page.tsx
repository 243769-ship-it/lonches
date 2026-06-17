"use client";

type Status = "PENDING" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";

const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; icon: string }> = {
  PENDING:   { label: "Pendiente",  color: "#E07A30", bg: "#E07A3018", icon: "⏳" },
  PREPARING: { label: "Preparando", color: "#F5C842", bg: "#F5C84218", icon: "👨‍🍳" },
  READY:     { label: "Listo",      color: "#4CAF72", bg: "#4CAF7218", icon: "🔔" },
  DELIVERED: { label: "Entregado",  color: "#8A8676", bg: "#8A867618", icon: "✅" },
  CANCELLED: { label: "Cancelado",  color: "#E05252", bg: "#E0525218", icon: "✕" },
};

const ORDERS = [
  {
    id: "o1d2e3f4",
    status: "READY" as Status,
    total: 116,
    createdAt: "2026-05-29T10:10:00Z",
    items: [
      { name: "Tacos de guisado", quantity: 2, unitPrice: 35 },
      { name: "Café de olla", quantity: 1, unitPrice: 18 },
      { name: "Tamales (2 pz)", quantity: 1, unitPrice: 28 },
    ],
  },
  {
    id: "o0c1d2e3",
    status: "DELIVERED" as Status,
    total: 70,
    createdAt: "2026-05-28T11:30:00Z",
    items: [
      { name: "Enchiladas verdes", quantity: 1, unitPrice: 45 },
      { name: "Agua de Jamaica", quantity: 1, unitPrice: 15 },
      { name: "Quesadillas (2 pz)", quantity: 0.33, unitPrice: 30 },
    ],
  },
  {
    id: "ob2c3d4e",
    status: "CANCELLED" as Status,
    total: 40,
    createdAt: "2026-05-27T09:05:00Z",
    items: [{ name: "Torta de jamón", quantity: 1, unitPrice: 40 }],
  },
];

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("es-MX", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export default function OrdersPage() {
  const active = ORDERS.find((o) => o.status === "PENDING" || o.status === "PREPARING" || o.status === "READY");

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1.5rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
          Matrícula 243766
        </p>
        <h1 style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>Mis pedidos</h1>
      </div>

      {/* Active order banner */}
      {active && active.status === "READY" && (
        <div
          style={{
            background: "#4CAF7215",
            border: "1.5px solid #4CAF72",
            borderRadius: 14,
            padding: "1rem 1.4rem",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span style={{ fontSize: "1.8rem" }}>🔔</span>
          <div>
            <p style={{ margin: 0, fontWeight: 800, color: "#4CAF72", fontSize: "1rem" }}>¡Tu pedido está listo!</p>
            <p style={{ margin: "0.2rem 0 0", color: "var(--text-muted)", fontSize: "0.85rem" }}>
              Pasa a recogerlo al mostrador. Recuerda pagar ${active.total}.00 en efectivo.
            </p>
          </div>
        </div>
      )}

      {/* Orders list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {ORDERS.map((order) => {
          const st = STATUS_CONFIG[order.status];
          return (
            <div
              key={order.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: "0.85rem 1.2rem",
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    #{order.id.slice(0, 8).toUpperCase()}
                  </span>
                  <span
                    style={{
                      padding: "0.2rem 0.6rem",
                      borderRadius: 6,
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: st.color,
                      background: st.bg,
                      border: `1px solid ${st.color}30`,
                      textTransform: "uppercase",
                    }}
                  >
                    {st.icon} {st.label}
                  </span>
                </div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>{formatDate(order.createdAt)}</span>
              </div>

              {/* Items */}
              <div style={{ padding: "0.75rem 1.2rem" }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0.35rem 0", fontSize: "0.88rem", borderBottom: i < order.items.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <span style={{ color: "var(--text-muted)" }}>
                      {Math.round(item.quantity)}× {item.name}
                    </span>
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>
                      ${(item.unitPrice * Math.round(item.quantity)).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div
                style={{
                  padding: "0.75rem 1.2rem",
                  background: "var(--surface-2)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>💵 Pago en efectivo</span>
                <span style={{ fontWeight: 900, color: "var(--yellow)", fontSize: "1.05rem" }}>
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}