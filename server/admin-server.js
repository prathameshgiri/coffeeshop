const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const authenticateToken = require('./middleware/authMiddleware');

const app = express();
const PORT = 4000;
const JWT_SECRET = "coffeeshop_secret_2024";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../admin')));

// Helpers
const DATA_DIR = path.join(__dirname, 'data');
const readData = (file) => {
    try {
        const p = path.join(DATA_DIR, `${file}.json`);
        if (!fs.existsSync(p)) return [];
        return JSON.parse(fs.readFileSync(p, 'utf-8'));
    } catch (e) {
        return [];
    }
};
const writeData = (file, data) =>
    fs.writeFileSync(path.join(DATA_DIR, `${file}.json`), JSON.stringify(data, null, 2));

// ===== ADMIN LOGIN =====
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin123') {
        const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '8h' });
        res.json({ token, username });
    } else {
        res.status(401).json({ message: 'Invalid credentials. Try admin / admin123' });
    }
});

// ===== ORDERS (Protected) =====
app.get('/api/admin/orders', authenticateToken, (req, res) => {
    res.json(readData('orders'));
});

app.put('/api/admin/orders/:id', authenticateToken, (req, res) => {
    const orders = readData('orders');
    const index = orders.findIndex(o => o.id === req.params.id);
    if (index !== -1) {
        orders[index] = { ...orders[index], ...req.body };
        writeData('orders', orders);
        res.json({ message: "Order updated", order: orders[index] });
    } else {
        res.status(404).json({ message: "Order not found" });
    }
});

app.delete('/api/admin/orders/:id', authenticateToken, (req, res) => {
    let orders = readData('orders');
    orders = orders.filter(o => o.id !== req.params.id);
    writeData('orders', orders);
    res.json({ message: "Order deleted" });
});

// ===== MENU (Protected) =====
app.get('/api/admin/menu', authenticateToken, (req, res) => res.json(readData('menu')));

app.post('/api/admin/menu', authenticateToken, (req, res) => {
    const menu = readData('menu');
    const newItem = { id: uuidv4(), ...req.body, available: true };
    menu.push(newItem);
    writeData('menu', menu);
    res.json({ message: "Item added", item: newItem });
});

app.put('/api/admin/menu/:id', authenticateToken, (req, res) => {
    const menu = readData('menu');
    const index = menu.findIndex(m => m.id === req.params.id);
    if (index !== -1) {
        menu[index] = { ...menu[index], ...req.body };
        writeData('menu', menu);
        res.json({ message: "Item updated", item: menu[index] });
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

app.delete('/api/admin/menu/:id', authenticateToken, (req, res) => {
    let menu = readData('menu');
    menu = menu.filter(m => m.id !== req.params.id);
    writeData('menu', menu);
    res.json({ message: "Item deleted" });
});

// ===== INVENTORY (Protected) =====
app.get('/api/admin/inventory', authenticateToken, (req, res) => res.json(readData('inventory')));

app.post('/api/admin/inventory', authenticateToken, (req, res) => {
    const inv = readData('inventory');
    const newItem = { id: uuidv4(), ...req.body, lastUpdated: new Date().toISOString().split('T')[0] };
    inv.push(newItem);
    writeData('inventory', inv);
    res.json({ message: "Item added", item: newItem });
});

app.put('/api/admin/inventory/:id', authenticateToken, (req, res) => {
    const inv = readData('inventory');
    const index = inv.findIndex(i => i.id === req.params.id);
    if (index !== -1) {
        inv[index] = { ...inv[index], ...req.body, lastUpdated: new Date().toISOString().split('T')[0] };
        writeData('inventory', inv);
        res.json({ message: "Inventory updated", item: inv[index] });
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

app.delete('/api/admin/inventory/:id', authenticateToken, (req, res) => {
    let inv = readData('inventory');
    inv = inv.filter(i => i.id !== req.params.id);
    writeData('inventory', inv);
    res.json({ message: "Item deleted" });
});

// ===== STAFF (Protected) =====
app.get('/api/admin/staff', authenticateToken, (req, res) => res.json(readData('staff')));

app.post('/api/admin/staff', authenticateToken, (req, res) => {
    const staff = readData('staff');
    const newStaff = { id: uuidv4(), ...req.body, attendance: req.body.attendance !== undefined ? req.body.attendance : true };
    staff.push(newStaff);
    writeData('staff', staff);
    res.json({ message: "Staff added", staff: newStaff });
});

app.put('/api/admin/staff/:id', authenticateToken, (req, res) => {
    const staff = readData('staff');
    const index = staff.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        staff[index] = { ...staff[index], ...req.body };
        writeData('staff', staff);
        res.json({ message: "Staff updated", staff: staff[index] });
    } else {
        res.status(404).json({ message: "Staff not found" });
    }
});

app.delete('/api/admin/staff/:id', authenticateToken, (req, res) => {
    let staff = readData('staff');
    staff = staff.filter(s => s.id !== req.params.id);
    writeData('staff', staff);
    res.json({ message: "Staff deleted" });
});

// ===== RESERVATIONS (Protected) =====
app.get('/api/admin/reservations', authenticateToken, (req, res) => {
    const resPath = path.join(DATA_DIR, 'reservations.json');
    if (!fs.existsSync(resPath)) return res.json([]);
    res.json(JSON.parse(fs.readFileSync(resPath, 'utf-8')));
});

app.put('/api/admin/reservations/:id', authenticateToken, (req, res) => {
    const resPath = path.join(DATA_DIR, 'reservations.json');
    if (!fs.existsSync(resPath)) return res.status(404).json({ message: 'No reservations' });
    let reservations = JSON.parse(fs.readFileSync(resPath, 'utf-8'));
    const index = reservations.findIndex(r => r.id === req.params.id);
    if (index !== -1) {
        reservations[index] = { ...reservations[index], ...req.body };
        fs.writeFileSync(resPath, JSON.stringify(reservations, null, 2));
        res.json({ message: "Reservation updated" });
    } else {
        res.status(404).json({ message: "Reservation not found" });
    }
});

// ===== MESSAGES (Protected) =====
app.get('/api/admin/messages', authenticateToken, (req, res) => {
    const msgPath = path.join(DATA_DIR, 'messages.json');
    if (!fs.existsSync(msgPath)) return res.json([]);
    res.json(JSON.parse(fs.readFileSync(msgPath, 'utf-8')));
});

app.delete('/api/admin/messages/:id', authenticateToken, (req, res) => {
    const msgPath = path.join(DATA_DIR, 'messages.json');
    if (!fs.existsSync(msgPath)) return res.status(404).json({ message: 'Not found' });
    let messages = JSON.parse(fs.readFileSync(msgPath, 'utf-8'));
    messages = messages.filter(m => m.id !== req.params.id);
    fs.writeFileSync(msgPath, JSON.stringify(messages, null, 2));
    res.json({ message: "Message deleted" });
});

app.delete('/api/admin/reservations/:id', authenticateToken, (req, res) => {
    const resPath = path.join(DATA_DIR, 'reservations.json');
    if (!fs.existsSync(resPath)) return res.json({ message: 'Deleted' });
    let reservations = JSON.parse(fs.readFileSync(resPath, 'utf-8'));
    reservations = reservations.filter(r => r.id !== req.params.id);
    fs.writeFileSync(resPath, JSON.stringify(reservations, null, 2));
    res.json({ message: 'Reservation deleted' });
});

// ===== REPORTS (Protected) =====
app.get('/api/admin/reports', authenticateToken, (req, res) => {
    const orders = readData('orders');
    const inventory = readData('inventory');
    
    const today = new Date().toDateString();
    const todayOrders = orders.filter(o => new Date(o.date).toDateString() === today);
    const todayRevenue = todayOrders.reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);
    const totalRevenue = orders.reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0);
    
    const categorySales = {};
    orders.forEach(o => {
        if (o.items) o.items.forEach(item => {
            categorySales[item.name] = (categorySales[item.name] || 0) + item.qty;
        });
    });
    
    const lowStock = inventory.filter(i => parseFloat(i.quantity) <= parseFloat(i.minStock));
    
    const avgOrderValue = orders.length ? (totalRevenue / orders.length) : 0;
    res.json({
        todayRevenue: todayRevenue.toFixed(2),
        totalRevenue: totalRevenue.toFixed(2),
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === 'Pending').length,
        preparingOrders: orders.filter(o => o.status === 'Preparing').length,
        lowStockCount: lowStock.length,
        avgOrderValue: avgOrderValue.toFixed(2),
        categorySales
    });
});

// Fallback
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../admin/index.html'));
});

app.listen(PORT, () => {
    console.log(`\x1b[32m✓\x1b[0m Admin panel running on \x1b[36mhttp://localhost:${PORT}\x1b[0m`);
});
