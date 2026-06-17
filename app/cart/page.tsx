"use client";
import { useState } from "react";

const CART_ITEMS = [
  { id: "m1", name: "Tacos de guisado", price: 35, quantity: 2 },
  { id: "m7", name: "Café de olla", price: 18, quantity: 1 },
  { id: "m8", name: "Tamales (2 pz)", price: 28, quantity: 1 },
];

export default function CartPage() {
  const [items, setItems] = useState(CART_ITEMS);
  const [submitted, setSubmitted] = useState(false);
  const [orderId] = useState("o1d2e3f4-a1b2-c3d4-e5f6-789012345678");

  const changeQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  if (submitted) {
    return (
      <main style={{ maxWidth: 520, margin: "0 auto", padding: "4rem 1.5rem", textAlign: "center" }}>
        <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🧾</div>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, color: "var(--yellow)", marginBottom: "0.5rem" }}>
          ¡Pedido enviado!
        </h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "2rem", lineHeight: 1.6 }}>
          Tu pedido está en la fila. Pasa a recogerlo cuando recibas la notificación.
        </p>

        {/* Order ticket */}
        <div
          style={{
            background: "var(--surface)",
            border: "1.5px dashed var(--border)",
            borderRadius: 14,
            padding: "1.5rem",
            marginBottom: "2rem",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", paddingBottom: "0.75rem", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Pedido</span>
            <span style={{ fontSize: "0.75rem", color: "var(--yellow)", fontWeight: 700, fontFamily: "monospace" }}>#{orderId.slice(0, 8).toUpperCase()}</span>
          </div>
          {items.map((i) => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
              <span style={{ color: "var(--text-muted)" }}>{i.quantity}× {i.name}</span>
              <span style={{ color: "var(--text)", fontWeight: 600 }}>${(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" }}>
            <span style={{ fontWeight: 700 }}>Total a pagar</span>
            <span style={{ fontWeight: 900, color: "var(--yellow)", fontSize: "1.1rem" }}>${total.toFixed(2)}</span>
          </div>
          <p style={{ fontSize: "0.75rem", color: "var(--text-dim)", marginTop: "0.75rem" }}>
            💵 Pago en efectivo al recoger
          </p>
        </div>

        <a
          href="/orders"
          style={{
            display: "inline-block",
            padding: "0.7rem 1.6rem",
            background: "var(--yellow)",
            color: "var(--bg)",
            borderRadius: 10,
            fontWeight: 800,
            textDecoration: "none",
          }}
        >
          Ver mis pedidos
        </a>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 700, margin: "0 auto", padding: "2rem 1.5rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
          Click & Collect
        </p>
        <h1 style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>Tu carrito</h1>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--text-muted)" }}>
          <p style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛒</p>
          <p>Tu carrito está vacío.</p>
          <a href="/menu" style={{ color: "var(--yellow)", fontWeight: 700, textDecoration: "none" }}>Ir al menú →</a>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "1rem" }}>
          {/* Items */}
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "1rem 1.2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem" }}>{item.name}</p>
                <p style={{ margin: "0.2rem 0 0", color: "var(--text-muted)", fontSize: "0.82rem" }}>
                  ${item.price.toFixed(2)} c/u
                </p>
              </div>

              {/* Qty controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <button
                  onClick={() => changeQty(item.id, -1)}
                  style={{ width: 30, height: 30, borderRadius: 8, background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 700, cursor: "pointer" }}
                >−</button>
                <span style={{ minWidth: 20, textAlign: "center", fontWeight: 700 }}>{item.quantity}</span>
                <button
                  onClick={() => changeQty(item.id, 1)}
                  style={{ width: 30, height: 30, borderRadius: 8, background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text)", fontWeight: 700, cursor: "pointer" }}
                >+</button>
              </div>

              <span style={{ fontWeight: 800, color: "var(--yellow)", minWidth: 60, textAlign: "right" }}>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          {/* Summary card */}
          <div
            style={{
              background: "var(--surface)",
              border: "1.5px dashed var(--border)",
              borderRadius: 14,
              padding: "1.2rem 1.4rem",
              marginTop: "0.5rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem", color: "var(--text-muted)", fontSize: "0.88rem" }}>
              <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} artículos)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" }}>
              <span style={{ fontWeight: 800, fontSize: "1rem" }}>Total</span>
              <span style={{ fontWeight: 900, fontSize: "1.3rem", color: "var(--yellow)" }}>${total.toFixed(2)}</span>
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-dim)", margin: "0.6rem 0 0" }}>
              💵 Pago en efectivo al recoger · Fondo de garantía $150 MXN requerido
            </p>
          </div>

          <button
            onClick={() => setSubmitted(true)}
            style={{
              width: "100%",
              padding: "0.9rem",
              background: "var(--yellow)",
              color: "var(--bg)",
              border: "none",
              borderRadius: 12,
              fontWeight: 900,
              fontSize: "1rem",
              cursor: "pointer",
              letterSpacing: "-0.01em",
            }}
          >
            Confirmar pedido — ${total.toFixed(2)}
          </button>
        </div>
      )}
    </main>
  );
}