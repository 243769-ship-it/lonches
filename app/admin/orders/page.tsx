"use client";
import { useState } from "react";

type Status = "PENDING" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";

const NEXT_STATUS: Partial<Record<Status, Status>> = {
  PENDING: "PREPARING",
  PREPARING: "READY",
  READY: "DELIVERED",
};

const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; icon: string }> = {
  PENDING:   { label: "Pendiente",  color: "#E07A30", bg: "#E07A3018", icon: "⏳" },
  PREPARING: { label: "Preparando", color: "#F5C842", bg: "#F5C84218", icon: "👨‍🍳" },
  READY:     { label: "Listo",      color: "#4CAF72", bg: "#4CAF7218", icon: "🔔" },
  DELIVERED: { label: "Entregado",  color: "#8A8676", bg: "#8A867618", icon: "✅" },
  CANCELLED: { label: "Cancelado",  color: "#E05252", bg: "#E0525218", icon: "✕" },
};

const INITIAL_ORDERS = [
  { id: "o1d2e3f4", matricula: "243769", status: "PENDING" as Status, total: 116, createdAt: "10:10", items: ["Tacos de guisado ×2", "Café de olla ×1", "Tamales ×1"] },
  { id: "o2e3f4g5", matricula: "243701", status: "PREPARING" as Status, total: 60, createdAt: "10:22", items: ["Enchiladas verdes ×1", "Agua de Jamaica ×1"] },
  { id: "o3f4g5h6", matricula: "243745", status: "READY" as Status, total: 40, createdAt: "09:55", items: ["Torta de jamón ×1"] },
  { id: "o4g5h6i7", matricula: "243680", status: "DELIVERED" as Status, total: 75, createdAt: "09:30", items: ["Tacos de guisado ×1", "Quesadillas ×1", "Café ×1"] },
  { id: "o5h6i7j8", matricula: "243712", status: "PENDING" as Status, total: 28, createdAt: "10:35", items: ["Tamales (2 pz) ×1"] },
];

const STATUSES: (Status | "ALL")[] = ["ALL", "PENDING", "PREPARING", "READY", "DELIVERED", "CANCELLED"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [filter, setFilter] = useState<Status | "ALL">("ALL");

  const advance = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const next = NEXT_STATUS[o.status];
        return next ? { ...o, status: next } : o;
      })
    );
  };

  const cancel = (id: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "CANCELLED" as Status } : o)));
  };

  const filtered = filter === "ALL" ? orders : orders.filter((o) => o.status === filter);

  const counts = orders.reduce(
    (acc, o) => ({ ...acc, [o.status]: (acc[o.status as keyof typeof acc] || 0) + 1 }),
    {} as Record<string, number>
  );

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
        <div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
            Panel de administración
          </p>
          <h1 style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>Pedidos</h1>
        </div>
        <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Hoy · 10:40 hrs</span>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem", marginBottom: "1.5rem" }}>
        {(["PENDING", "PREPARING", "READY", "DELIVERED"] as Status[]).map((s) => {
          const cfg = STATUS_CONFIG[s];
          return (
            <div
              key={s}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "1rem",
                borderTop: `3px solid ${cfg.color}`,
              }}
            >
              <p style={{ margin: 0, fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {cfg.icon} {cfg.label}
              </p>
              <p style={{ margin: "0.4rem 0 0", fontSize: "2rem", fontWeight: 900, color: cfg.color }}>
                {counts[s] || 0}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "0.35rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: "0.35rem 0.85rem",
              borderRadius: 8,
              border: "1px solid",
              borderColor: filter === s ? "var(--yellow)" : "var(--border)",
              background: filter === s ? "var(--yellow)" : "transparent",
              color: filter === s ? "var(--bg)" : "var(--text-muted)",
              fontWeight: 600,
              fontSize: "0.8rem",
              cursor: "pointer",
            }}
          >
            {s === "ALL" ? "Todos" : STATUS_CONFIG[s].label}
            {s !== "ALL" && counts[s] ? (
              <span style={{ marginLeft: "0.3rem", background: filter === s ? "var(--bg)" : "var(--surface-2)", color: filter === s ? "var(--yellow)" : "var(--text-muted)", borderRadius: 99, padding: "0 0.35rem", fontSize: "0.72rem" }}>
                {counts[s]}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Orders table */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {filtered.map((order) => {
          const cfg = STATUS_CONFIG[order.status];
          const nextSt = NEXT_STATUS[order.status];
          return (
            <div
              key={order.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "1rem 1.2rem",
                display: "grid",
                gridTemplateColumns: "auto 1fr auto auto",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              {/* Status indicator */}
              <span
                style={{
                  padding: "0.25rem 0.65rem",
                  borderRadius: 6,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: cfg.color,
                  background: cfg.bg,
                  border: `1px solid ${cfg.color}30`,
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                {cfg.icon} {cfg.label}
              </span>

              {/* Info */}
              <div>
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.25rem" }}>
                  <span style={{ fontFamily: "monospace", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    #{order.id.slice(0, 8).toUpperCase()}
                  </span>
                  <span style={{ fontSize: "0.78rem", color: "var(--yellow)", fontWeight: 700 }}>
                    Mat. {order.matricula}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-dim)" }}>{order.createdAt}</span>
                </div>
                <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  {order.items.join(" · ")}
                </p>
              </div>

              {/* Total */}
              <span style={{ fontWeight: 900, color: "var(--yellow)", fontSize: "1rem", whiteSpace: "nowrap" }}>
                ${order.total.toFixed(2)}
              </span>

              {/* Actions */}
              <div style={{ display: "flex", gap: "0.4rem" }}>
                {nextSt && (
                  <button
                    onClick={() => advance(order.id)}
                    style={{
                      padding: "0.4rem 0.85rem",
                      background: "var(--yellow)",
                      color: "var(--bg)",
                      border: "none",
                      borderRadius: 8,
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    → {STATUS_CONFIG[nextSt].label}
                  </button>
                )}
                {(order.status === "PENDING" || order.status === "PREPARING") && (
                  <button
                    onClick={() => cancel(order.id)}
                    style={{
                      padding: "0.4rem 0.75rem",
                      background: "transparent",
                      color: "var(--red)",
                      border: "1px solid var(--red)40",
                      borderRadius: 8,
                      fontWeight: 700,
                      fontSize: "0.8rem",
                      cursor: "pointer",
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}