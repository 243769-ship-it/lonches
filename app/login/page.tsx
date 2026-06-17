"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({ matricula: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.matricula.trim()) e.matricula = "Ingresa tu matrícula.";
    if (!form.password) e.password = "Ingresa tu contraseña.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/menu";
    }, 1200);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "var(--bg)",
      }}
    >
      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1
            style={{
              fontWeight: 900,
              fontSize: "2.8rem",
              color: "var(--yellow)",
              letterSpacing: "-0.04em",
              margin: 0,
              lineHeight: 1,
            }}
          >
            LONCHE'S
          </h1>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.8rem",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              marginTop: "0.4rem",
            }}
          >
            Cafetería Universitaria
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 18,
            padding: "2rem",
          }}
        >
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 1.5rem", color: "var(--text)" }}>
            Iniciar sesión
          </h2>

          {/* Matrícula */}
          <div style={{ marginBottom: "1rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "0.4rem",
              }}
            >
              Matrícula
            </label>
            <input
              type="text"
              value={form.matricula}
              onChange={(e) => { setForm((p) => ({ ...p, matricula: e.target.value })); setErrors((p) => ({ ...p, matricula: "" })); }}
              placeholder="Ej. 243769"
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                background: "var(--surface-2)",
                border: `1px solid ${errors.matricula ? "var(--red)" : "var(--border)"}`,
                borderRadius: 10,
                color: "var(--text)",
                fontSize: "0.95rem",
                outline: "none",
              }}
            />
            {errors.matricula && (
              <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--red)" }}>{errors.matricula}</p>
            )}
          </div>

          {/* Password */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.75rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "0.4rem",
              }}
            >
              Contraseña
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => { setForm((p) => ({ ...p, password: e.target.value })); setErrors((p) => ({ ...p, password: "" })); }}
              placeholder="••••••••"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                background: "var(--surface-2)",
                border: `1px solid ${errors.password ? "var(--red)" : "var(--border)"}`,
                borderRadius: 10,
                color: "var(--text)",
                fontSize: "0.95rem",
                outline: "none",
              }}
            />
            {errors.password && (
              <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--red)" }}>{errors.password}</p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.85rem",
              background: loading ? "var(--yellow-dim)" : "var(--yellow)",
              color: "var(--bg)",
              border: "none",
              borderRadius: 12,
              fontWeight: 900,
              fontSize: "1rem",
              cursor: loading ? "not-allowed" : "pointer",
              letterSpacing: "-0.01em",
              transition: "background 0.15s",
            }}
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            ¿No tienes cuenta?{" "}
            <Link href="/register" style={{ color: "var(--yellow)", fontWeight: 700, textDecoration: "none" }}>
              Regístrate
            </Link>
          </p>
        </div>

        {/* Info */}
        <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.75rem", color: "var(--text-dim)", lineHeight: 1.6 }}>
          Servicio disponible lunes a viernes · 08:00–16:00 hrs
        </p>
      </div>
    </main>
  );
}