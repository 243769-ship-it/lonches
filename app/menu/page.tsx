"use client";
import { useState } from "react";

const MENU_ITEMS = [
  { id: "m1", name: "Tacos de guisado", description: "3 tacos con frijoles y salsa verde", price: 35, available: true, category: "Antojo" },
  { id: "m2", name: "Torta de jamón", description: "Telera con jamón, queso, aguacate y jitomate", price: 40, available: true, category: "Torta" },
  { id: "m3", name: "Quesadillas (2 pz)", description: "Con queso Oaxaca y epazote", price: 30, available: true, category: "Antojo" },
  { id: "m4", name: "Agua de Jamaica", description: "500 ml, sin azúcar o con azúcar", price: 15, available: true, category: "Bebida" },
  { id: "m5", name: "Sopa del día", description: "Consulta al mostrador", price: 25, available: false, category: "Plato" },
  { id: "m6", name: "Enchiladas verdes", description: "3 enchiladas con crema y queso fresco", price: 45, available: true, category: "Plato" },
  { id: "m7", name: "Café de olla", description: "Taza grande con piloncillo", price: 18, available: true, category: "Bebida" },
  { id: "m8", name: "Tamales (2 pz)", description: "Rajas con queso o pollo en salsa roja", price: 28, available: true, category: "Antojo" },
];

const CATEGORIES = ["Todos", "Antojo", "Torta", "Plato", "Bebida"];

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Todos");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});

  const filtered = MENU_ITEMS.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = cat === "Todos" || item.category === cat;
    const matchAvail = !onlyAvailable || item.available;
    return matchSearch && matchCat && matchAvail;
  });

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };
  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if ((next[id] || 0) > 1) next[id]--;
      else delete next[id];
      return next;
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
          Lunes – Viernes · 08:00–16:00
        </p>
        <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "var(--text)", letterSpacing: "-0.03em", margin: 0 }}>
          Menú del día
        </h1>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center", marginBottom: "1.5rem" }}>
        {/* Search */}
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-dim)" }}>🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar platillo..."
            style={{
              width: "100%",
              padding: "0.6rem 0.75rem 0.6rem 2.2rem",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              color: "var(--text)",
              fontSize: "0.9rem",
              outline: "none",
            }}
          />
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding: "0.4rem 0.9rem",
                borderRadius: 8,
                border: "1px solid",
                borderColor: cat === c ? "var(--yellow)" : "var(--border)",
                background: cat === c ? "var(--yellow)" : "transparent",
                color: cat === c ? "var(--bg)" : "var(--text-muted)",
                fontWeight: 600,
                fontSize: "0.82rem",
                cursor: "pointer",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Available toggle */}
        <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", fontSize: "0.85rem", color: "var(--text-muted)" }}>
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            style={{ accentColor: "var(--yellow)", width: 15, height: 15 }}
          />
          Solo disponibles
        </label>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
        {filtered.map((item) => {
          const qty = cart[item.id] || 0;
          return (
            <div
              key={item.id}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 14,
                overflow: "hidden",
                opacity: item.available ? 1 : 0.5,
                transition: "border-color 0.15s",
                borderColor: qty > 0 ? "var(--yellow)" : "var(--border)",
              }}
            >
              {/* Ticket-style top strip */}
              <div
                style={{
                  height: 4,
                  background: item.available ? "var(--yellow)" : "var(--border)",
                }}
              />
              <div style={{ padding: "1rem 1.1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--yellow-dim)",
                    }}
                  >
                    {item.category}
                  </span>
                  {!item.available && (
                    <span style={{ fontSize: "0.68rem", color: "var(--red)", fontWeight: 600 }}>Agotado</span>
                  )}
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 800, margin: "0 0 0.3rem", color: "var(--text)" }}>{item.name}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0 0 1rem", lineHeight: 1.5 }}>{item.description}</p>

                {/* Price + controls */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 900, fontSize: "1.2rem", color: "var(--yellow)" }}>
                    ${item.price.toFixed(2)}
                  </span>
                  {item.available && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      {qty > 0 && (
                        <>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                              width: 28, height: 28, borderRadius: 7,
                              background: "var(--surface-2)", border: "1px solid var(--border)",
                              color: "var(--text)", fontWeight: 700, cursor: "pointer", fontSize: "1rem",
                            }}
                          >−</button>
                          <span style={{ fontWeight: 700, minWidth: 16, textAlign: "center" }}>{qty}</span>
                        </>
                      )}
                      <button
                        onClick={() => addToCart(item.id)}
                        style={{
                          width: 28, height: 28, borderRadius: 7,
                          background: "var(--yellow)", border: "none",
                          color: "var(--bg)", fontWeight: 900, cursor: "pointer", fontSize: "1rem",
                        }}
                      >+</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating cart button */}
      {totalItems > 0 && (
        <div style={{ position: "fixed", bottom: "2rem", right: "2rem", zIndex: 100 }}>
          <a
            href="/cart"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.8rem 1.4rem",
              background: "var(--yellow)",
              color: "var(--bg)",
              borderRadius: 14,
              fontWeight: 800,
              fontSize: "0.95rem",
              textDecoration: "none",
              boxShadow: "0 8px 32px rgba(245,200,66,0.35)",
            }}
          >
            🛒 Ver carrito
            <span
              style={{
                background: "var(--bg)",
                color: "var(--yellow)",
                borderRadius: 99,
                padding: "0.1rem 0.5rem",
                fontSize: "0.8rem",
                fontWeight: 900,
              }}
            >
              {totalItems}
            </span>
          </a>
        </div>
      )}
    </main>
  );
}