"use client";
import { useState } from "react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  available: boolean;
  category: string;
};

const INITIAL_MENU: MenuItem[] = [
  { id: "m1", name: "Tacos de guisado", description: "3 tacos con frijoles y salsa verde", price: 35, available: true, category: "Antojo" },
  { id: "m2", name: "Torta de jamón", description: "Telera con jamón, queso, aguacate y jitomate", price: 40, available: true, category: "Torta" },
  { id: "m3", name: "Quesadillas (2 pz)", description: "Con queso Oaxaca y epazote", price: 30, available: true, category: "Antojo" },
  { id: "m4", name: "Agua de Jamaica", description: "500 ml, sin azúcar o con azúcar", price: 15, available: true, category: "Bebida" },
  { id: "m5", name: "Sopa del día", description: "Consulta al mostrador", price: 25, available: false, category: "Plato" },
  { id: "m6", name: "Enchiladas verdes", description: "3 enchiladas con crema y queso fresco", price: 45, available: true, category: "Plato" },
  { id: "m7", name: "Café de olla", description: "Taza grande con piloncillo", price: 18, available: true, category: "Bebida" },
  { id: "m8", name: "Tamales (2 pz)", description: "Rajas con queso o pollo en salsa roja", price: 28, available: true, category: "Antojo" },
];

const CATEGORIES = ["Antojo", "Torta", "Plato", "Bebida"];

const EMPTY_FORM = { name: "", description: "", price: "", category: "Antojo" };

export default function AdminMenuPage() {
  const [menu, setMenu] = useState(INITIAL_MENU);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editId, setEditId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = menu.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleAvail = (id: string) => {
    setMenu((prev) => prev.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  };

  const deleteItem = (id: string) => {
    setMenu((prev) => prev.filter((i) => i.id !== id));
  };

  const openEdit = (item: MenuItem) => {
    setEditId(item.id);
    setForm({ name: item.name, description: item.description, price: String(item.price), category: item.category });
    setShowForm(true);
    setErrors({});
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "El nombre es requerido.";
    if (!form.price || Number(form.price) <= 0) e.price = "El precio debe ser mayor a $0.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    if (editId) {
      setMenu((prev) =>
        prev.map((i) =>
          i.id === editId
            ? { ...i, name: form.name, description: form.description, price: Number(form.price), category: form.category }
            : i
        )
      );
    } else {
      const newItem: MenuItem = {
        id: `m${Date.now()}`,
        name: form.name,
        description: form.description,
        price: Number(form.price),
        category: form.category,
        available: true,
      };
      setMenu((prev) => [newItem, ...prev]);
    }
    setShowForm(false);
    setForm(EMPTY_FORM);
    setEditId(null);
    setErrors({});
  };

  return (
    <main style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem 1.5rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
        <div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
            Panel de administración
          </p>
          <h1 style={{ fontSize: "2rem", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>Gestión de menú</h1>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); setErrors({}); }}
          style={{
            padding: "0.6rem 1.2rem",
            background: "var(--yellow)",
            color: "var(--bg)",
            border: "none",
            borderRadius: 10,
            fontWeight: 800,
            fontSize: "0.9rem",
            cursor: "pointer",
          }}
        >
          + Agregar platillo
        </button>
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "1.25rem", maxWidth: 340 }}>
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
            fontSize: "0.88rem",
            outline: "none",
          }}
        />
      </div>

      {/* Add/Edit modal */}
      {showForm && (
        <div
          style={{
            position: "fixed", inset: 0, background: "#0F0E0Bcc", zIndex: 200,
            display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem",
          }}
          onClick={(e) => { if (e.target === e.currentTarget) { setShowForm(false); } }}
        >
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "2rem", width: "100%", maxWidth: 480 }}>
            <h2 style={{ margin: "0 0 1.5rem", fontSize: "1.2rem", fontWeight: 800 }}>
              {editId ? "Editar platillo" : "Nuevo platillo"}
            </h2>

            {[
              { key: "name", label: "Nombre", type: "text", placeholder: "Ej. Tacos de guisado" },
              { key: "description", label: "Descripción", type: "text", placeholder: "Ej. 3 tacos con frijoles" },
              { key: "price", label: "Precio (MXN)", type: "number", placeholder: "0.00" },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key} style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {label}
                </label>
                <input
                  type={type}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                  placeholder={placeholder}
                  style={{
                    width: "100%",
                    padding: "0.65rem 0.9rem",
                    background: "var(--surface-2)",
                    border: `1px solid ${errors[key] ? "var(--red)" : "var(--border)"}`,
                    borderRadius: 10,
                    color: "var(--text)",
                    fontSize: "0.9rem",
                    outline: "none",
                  }}
                />
                {errors[key] && <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--red)" }}>{errors[key]}</p>}
              </div>
            ))}

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Categoría
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                style={{
                  width: "100%",
                  padding: "0.65rem 0.9rem",
                  background: "var(--surface-2)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  color: "var(--text)",
                  fontSize: "0.9rem",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div style={{ display: "flex", gap: "0.6rem" }}>
              <button
                onClick={handleSubmit}
                style={{
                  flex: 1,
                  padding: "0.75rem",
                  background: "var(--yellow)",
                  color: "var(--bg)",
                  border: "none",
                  borderRadius: 10,
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  cursor: "pointer",
                }}
              >
                {editId ? "Guardar cambios" : "Agregar platillo"}
              </button>
              <button
                onClick={() => { setShowForm(false); setErrors({}); }}
                style={{
                  padding: "0.75rem 1rem",
                  background: "transparent",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Menu table */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Platillo", "Categoría", "Precio", "Disponible", "Acciones"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "0.75rem 1rem",
                    textAlign: "left",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr
                key={item.id}
                style={{ borderBottom: i < filtered.length - 1 ? "1px solid var(--border)" : "none" }}
              >
                <td style={{ padding: "0.85rem 1rem" }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: "0.9rem" }}>{item.name}</p>
                  <p style={{ margin: "0.15rem 0 0", fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.description}</p>
                </td>
                <td style={{ padding: "0.85rem 1rem" }}>
                  <span style={{ fontSize: "0.78rem", color: "var(--yellow-dim)", fontWeight: 600 }}>{item.category}</span>
                </td>
                <td style={{ padding: "0.85rem 1rem", fontWeight: 800, color: "var(--yellow)", fontSize: "0.95rem" }}>
                  ${item.price.toFixed(2)}
                </td>
                <td style={{ padding: "0.85rem 1rem" }}>
                  <button
                    onClick={() => toggleAvail(item.id)}
                    style={{
                      padding: "0.25rem 0.7rem",
                      borderRadius: 6,
                      border: "1px solid",
                      borderColor: item.available ? "#4CAF7240" : "var(--border)",
                      background: item.available ? "#4CAF7215" : "transparent",
                      color: item.available ? "#4CAF72" : "var(--text-dim)",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      cursor: "pointer",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.available ? "Disponible" : "Agotado"}
                  </button>
                </td>
                <td style={{ padding: "0.85rem 1rem" }}>
                  <div style={{ display: "flex", gap: "0.4rem" }}>
                    <button
                      onClick={() => openEdit(item)}
                      style={{
                        padding: "0.3rem 0.7rem",
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        borderRadius: 7,
                        color: "var(--text-muted)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      style={{
                        padding: "0.3rem 0.7rem",
                        background: "transparent",
                        border: "1px solid var(--red)40",
                        borderRadius: 7,
                        color: "var(--red)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-dim)", textAlign: "right" }}>
        {filtered.length} platillo{filtered.length !== 1 ? "s" : ""} · {menu.filter((i) => i.available).length} disponibles
      </p>
    </main>
  );
}