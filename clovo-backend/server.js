const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(require('cors')());

// ✅ Connect to MongoDB (no deprecated options)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Import Order model
const Order = require('./models/Order');

// GET all orders
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        console.error("GET /api/orders error:", err);
        res.status(500).json({ error: err.message });
    }
});

// POST new order
app.post('/api/orders', async (req, res) => {
    try {
        if (!req.body.item) throw new Error("Item field is required");
        const newOrder = new Order({ item: req.body.item });
        await newOrder.save();
        res.json(newOrder);
    } catch (err) {
        console.error("POST /api/orders error:", err);
        res.status(500).json({ error: err.message });
    }
});

// Start server
app.listen(5000, () => console.log('Server running on port 5000'));
