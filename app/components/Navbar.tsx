"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "Menú", href: "/menu", icon: "🍽️" },
  { label: "Mi carrito", href: "/cart", icon: "🛒" },
  { label: "Mis pedidos", href: "/orders", icon: "📋" },
];

export default function Navbar() {
  const path = usePathname();
  const isAdmin = path.startsWith("/admin");

  return (
    <header
      style={{
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 1.5rem",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/menu" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontWeight: 900,
              fontSize: "1.4rem",
              color: "var(--yellow)",
              letterSpacing: "-0.03em",
            }}
          >
            LONCHE'S
          </span>
          <span
            style={{
              marginLeft: "0.4rem",
              fontSize: "0.7rem",
              color: "var(--text-muted)",
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            cafetería
          </span>
        </Link>

        {/* Nav links */}
        {!isAdmin ? (
          <nav style={{ display: "flex", gap: "0.25rem" }}>
            {NAV.map((item) => {
              const active = path === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    textDecoration: "none",
                    padding: "0.4rem 0.9rem",
                    borderRadius: 8,
                    fontSize: "0.85rem",
                    fontWeight: active ? 700 : 500,
                    color: active ? "var(--bg)" : "var(--text-muted)",
                    background: active ? "var(--yellow)" : "transparent",
                    transition: "all 0.15s",
                  }}
                >
                  <span style={{ marginRight: "0.3rem" }}>{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : (
          <nav style={{ display: "flex", gap: "0.25rem" }}>
            {[
              { label: "Pedidos", href: "/admin/orders" },
              { label: "Menú", href: "/admin/menu" },
            ].map((item) => {
              const active = path === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    textDecoration: "none",
                    padding: "0.4rem 0.9rem",
                    borderRadius: 8,
                    fontSize: "0.85rem",
                    fontWeight: active ? 700 : 500,
                    color: active ? "var(--bg)" : "var(--text-muted)",
                    background: active ? "var(--yellow)" : "transparent",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        {/* User pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          {isAdmin && (
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                padding: "0.2rem 0.5rem",
                borderRadius: 4,
                background: "var(--yellow)",
                color: "var(--bg)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Admin
            </span>
          )}
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "var(--surface-2)",
              border: "1.5px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              cursor: "pointer",
            }}
          >
            {isAdmin ? "LV" : "VA"}
          </div>
        </div>
      </div>
    </header>
  );
}