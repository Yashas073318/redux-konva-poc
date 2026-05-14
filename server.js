const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Node = require('./models/Node');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://yashas:yashas12345@cluster0.ghbhs59.mongodb.net/db_name';

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// GET all nodes
app.get('/api/nodes', async (req, res) => {
    try {
        const nodes = await Node.find();
        const statuses = ['healthy', 'warning', 'critical'];
        const dynamicNodes = nodes.map(node => ({
            ...node.toObject(),
            status: Math.random() > 0.7 ? statuses[Math.floor(Math.random() * statuses.length)] : node.status
        }));
        res.json(dynamicNodes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// CREATE a new node
app.post('/api/nodes', async (req, res) => {
    const { name, type, x, y } = req.body;
    const id = `${type}-${Date.now()}`;
    try {
        const newNode = new Node({ id, name, type, x, y, status: 'healthy' });
        await newNode.save();
        res.status(201).json(newNode);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE coordinates
app.post('/api/nodes/update-coordinates', async (req, res) => {
    const { id, x, y } = req.body;
    try {
        const updatedNode = await Node.findOneAndUpdate(
            { id },
            { x, y },
            { new: true }
        );
        if (!updatedNode) return res.status(404).json({ message: 'Node not found' });
        res.json(updatedNode);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
