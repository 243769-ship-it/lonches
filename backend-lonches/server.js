const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Simulación de Base de Datos
let users = [];
let menu = [{ id: "m1", name: "Tacos de guisado", description: "3 tacos con frijoles", price: 35.00, available: true }];
let orders = [];

// ================= USERS =================
app.post('/api/v1/users', (req, res) => {
    const { matricula, email, password } = req.body;
    // ERROR: Faltan datos (422)
    if (!matricula || !email || !password) {
        return res.status(422).json({ code: "VALIDATION_ERROR", message: "Datos inválidos", details: { error: "Faltan campos obligatorios" } });
    }
    // ERROR: Matrícula duplicada (409)
    if (users.find(u => u.matricula === matricula)) {
        return res.status(409).json({ code: "USER_ALREADY_EXISTS", message: "La matrícula ya está registrada.", details: { matricula } });
    }
    // OK: Creado (201)
    const newUser = { id: "u" + Date.now(), matricula, email, role: "STUDENT", isActive: true };
    users.push(newUser);
    res.status(201).json(newUser);
});

// ================= MENU =================
app.get('/api/v1/menu', (req, res) => {
    // ERROR: Límite excedido (400)
    if (req.query.limit && req.query.limit > 50) {
        return res.status(400).json({ code: "BAD_REQUEST", message: "Parámetro inválido.", details: { limit: "Debe ser un número entre 1 y 50" } });
    }
    // OK: Listar (200)
    res.status(200).json({ data: menu, meta: { page: 1, limit: 10, total: menu.length, totalPages: 1 } });
});

app.post('/api/v1/menu', (req, res) => {
    const { name, description, price, available } = req.body;
    // ERROR: Nombre duplicado (409)
    if (menu.find(m => m.name === name)) {
        return res.status(409).json({ code: "MENU_ITEM_DUPLICATE", message: "Ya existe un platillo con ese nombre.", details: { name } });
    }
    // OK: Creado (201)
    const newItem = { id: "m2", name, description, price, available };
    menu.push(newItem);
    res.status(201).json(newItem);
});

app.get('/api/v1/menu/:id', (req, res) => {
    const item = menu.find(m => m.id === req.params.id);
    // ERROR: No encontrado (404)
    if (!item) return res.status(404).json({ code: "MENU_ITEM_NOT_FOUND", message: "El platillo solicitado no existe.", details: { id: req.params.id } });
    // OK: Detalle (200)
    res.status(200).json(item);
});

// ================= ORDERS =================
app.post('/api/v1/orders', (req, res) => {
    const { items, simulateOutsideHours } = req.body;
    // ERROR: Fuera de horario (409)
    if (simulateOutsideHours) {
        return res.status(409).json({ code: "ORDER_OUTSIDE_HOURS", message: "El servicio opera de lunes a viernes de 08:00 a 16:00 hrs.", details: {} });
    }
    // ERROR: Ya tiene pedido activo (409)
    if (orders.find(o => o.status === "PENDING")) {
        return res.status(409).json({ code: "ORDER_ALREADY_ACTIVE", message: "Ya tienes un pedido activo.", details: {} });
    }
    // OK: Creado (201)
    const newOrder = { id: "o1", userId: "u1", status: "PENDING", total: 100, items };
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

app.get('/api/v1/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    // ERROR: No encontrado (404)
    if (!order) return res.status(404).json({ code: "ORDER_NOT_FOUND", message: "Pedido no encontrado.", details: { id: req.params.id } });
    res.status(200).json(order);
});

app.patch('/api/v1/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ code: "ORDER_NOT_FOUND", message: "Pedido no encontrado.", details: { id: req.params.id } });
    order.status = req.body.status;
    res.status(200).json(order);
});

// Levantar el servidor
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 API de Lonche's corriendo en http://localhost:${PORT}`);
});