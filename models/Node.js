const mongoose = require('mongoose');

const NodeSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    type: { type: String, enum: ['server', 'database', 'load_balancer'], required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    status: { type: String, enum: ['healthy', 'warning', 'critical'], default: 'healthy' },
    name: { type: String, required: true }
});

module.exports = mongoose.model('Node', NodeSchema);
