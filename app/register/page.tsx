"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({ matricula: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (key: string, value: string) => {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.matricula.trim()) e.matricula = "La matrícula es requerida.";
    else if (!/^\d{6}$/.test(form.matricula)) e.matricula = "La matrícula debe tener 6 dígitos.";
    if (!form.email.trim()) e.email = "El correo es requerido.";
    else if (!form.email.endsWith("@upchiapas.edu.mx")) e.email = "Debe ser un correo @upchiapas.edu.mx";
    if (!form.password) e.password = "La contraseña es requerida.";
    else if (form.password.length < 8) e.password = "Mínimo 8 caracteres.";
    if (!form.confirm) e.confirm = "Confirma tu contraseña.";
    else if (form.confirm !== form.password) e.confirm = "Las contraseñas no coinciden.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  if (success) {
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
        <div style={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--yellow)", marginBottom: "0.5rem" }}>
            ¡Cuenta creada!
          </h2>
          <p style={{ color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
            Tu cuenta fue registrada con la matrícula <strong style={{ color: "var(--text)" }}>{form.matricula}</strong>.
          </p>
          <p
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "0.85rem 1rem",
              fontSize: "0.85rem",
              color: "var(--text-muted)",
              marginBottom: "1.5rem",
              lineHeight: 1.6,
            }}
          >
            Recuerda entregar tu <strong style={{ color: "var(--yellow)" }}>fondo de garantía de $150 MXN</strong> en la cafetería para activar tu cuenta.
          </p>
          <Link
            href="/login"
            style={{
              display: "inline-block",
              padding: "0.75rem 2rem",
              background: "var(--yellow)",
              color: "var(--bg)",
              borderRadius: 12,
              fontWeight: 800,
              textDecoration: "none",
            }}
          >
            Ir a iniciar sesión
          </Link>
        </div>
      </main>
    );
  }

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
          <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "0 0 0.25rem", color: "var(--text)" }}>
            Crear cuenta
          </h2>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: "0 0 1.5rem" }}>
            Solo estudiantes con correo institucional.
          </p>

          {/* Fields */}
          {[
            { key: "matricula", label: "Matrícula", type: "text", placeholder: "Ej. 243769" },
            { key: "email", label: "Correo institucional", type: "email", placeholder: "243769@upchiapas.edu.mx" },
            { key: "password", label: "Contraseña", type: "password", placeholder: "Mínimo 8 caracteres" },
            { key: "confirm", label: "Confirmar contraseña", type: "password", placeholder: "Repite tu contraseña" },
          ].map(({ key, label, type, placeholder }) => (
            <div key={key} style={{ marginBottom: "1rem" }}>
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
                {label}
              </label>
              <input
                type={type}
                value={form[key as keyof typeof form]}
                onChange={(e) => set(key, e.target.value)}
                placeholder={placeholder}
                style={{
                  width: "100%",
                  padding: "0.7rem 1rem",
                  background: "var(--surface-2)",
                  border: `1px solid ${errors[key] ? "var(--red)" : "var(--border)"}`,
                  borderRadius: 10,
                  color: "var(--text)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
              {errors[key] && (
                <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--red)" }}>{errors[key]}</p>
              )}
            </div>
          ))}

          {/* Guarantee notice */}
          <div
            style={{
              background: "#F5C84210",
              border: "1px solid #F5C84230",
              borderRadius: 10,
              padding: "0.75rem 1rem",
              marginBottom: "1.25rem",
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            💛 Se requiere entregar un <strong style={{ color: "var(--yellow)" }}>fondo de garantía de $150 MXN</strong> en la cafetería para activar tu cuenta.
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
              transition: "background 0.15s",
            }}
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>

          <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" style={{ color: "var(--yellow)", fontWeight: 700, textDecoration: "none" }}>
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}