const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Helpers to read/write JSON data files
const DATA_DIR = path.join(__dirname, 'data');
const readData = (file) => {
    try {
        return JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${file}.json`), 'utf-8'));
    } catch (e) {
        return [];
    }
};
const writeData = (file, data) =>
    fs.writeFileSync(path.join(DATA_DIR, `${file}.json`), JSON.stringify(data, null, 2));

// ===== MENU =====
app.get('/api/menu', (req, res) => {
    try {
        const menu = readData('menu');
        res.json(menu);
    } catch (err) {
        res.status(500).json({ message: "Error reading menu" });
    }
});

// ===== ORDERS =====
app.post('/api/orders', (req, res) => {
    try {
        const orders = readData('orders');
        const newOrder = {
            id: uuidv4(),
            ...req.body,
            status: "Pending",
            date: new Date().toISOString()
        };
        orders.push(newOrder);
        writeData('orders', orders);
        res.status(201).json({
            message: "Order placed successfully",
            orderId: newOrder.id,
            order: newOrder
        });
    } catch (err) {
        res.status(500).json({ message: "Error placing order" });
    }
});

// ===== RESERVATIONS =====
app.post('/api/reservations', (req, res) => {
    try {
        // Read existing reservations if any
        let reservations = [];
        const resPath = path.join(DATA_DIR, 'reservations.json');
        if (fs.existsSync(resPath)) {
            reservations = JSON.parse(fs.readFileSync(resPath, 'utf-8'));
        }
        const newReservation = {
            id: uuidv4(),
            ...req.body,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };
        reservations.push(newReservation);
        fs.writeFileSync(resPath, JSON.stringify(reservations, null, 2));
        res.status(201).json({
            message: "Reservation confirmed successfully",
            reservationId: newReservation.id
        });
    } catch (err) {
        res.status(500).json({ message: "Error making reservation" });
    }
});

// ===== NEWSLETTER =====
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email required' });
    res.json({ message: 'Successfully subscribed to newsletter!' });
});

// ===== MESSAGES =====
app.post('/api/messages', (req, res) => {
    try {
        const msgPath = path.join(DATA_DIR, 'messages.json');
        let messages = [];
        if (fs.existsSync(msgPath)) {
            messages = JSON.parse(fs.readFileSync(msgPath, 'utf-8'));
        }
        const newMsg = {
            id: uuidv4(),
            ...req.body,
            date: new Date().toISOString()
        };
        messages.push(newMsg);
        fs.writeFileSync(msgPath, JSON.stringify(messages, null, 2));
        res.status(201).json({ message: "Message sent successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error sending message" });
    }
});

// Fallback to index.html for SPA-style routing
app.get('*', (req, res) => {
    const file = path.join(__dirname, '../public', req.path);
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        res.sendFile(file);
    } else {
        res.sendFile(path.join(__dirname, '../public/index.html'));
    }
});

app.listen(PORT, () => {
    console.log(`\x1b[32m✓\x1b[0m Customer site running on \x1b[36mhttp://localhost:${PORT}\x1b[0m`);
});
