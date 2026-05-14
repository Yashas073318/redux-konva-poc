const mongoose = require('mongoose');
const Node = require('./models/Node');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://yashas:yashas12345@cluster0.ghbhs59.mongodb.net/db_name';

const initialNodes = [
    { id: 'srv-1', name: 'Primary Server', type: 'server', x: 100, y: 100, status: 'healthy' },
    { id: 'srv-2', name: 'Backup Server', type: 'server', x: 100, y: 300, status: 'healthy' },
    { id: 'db-1', name: 'Main DB', type: 'database', x: 400, y: 200, status: 'healthy' },
    { id: 'lb-1', name: 'Edge LB', type: 'load_balancer', x: 700, y: 200, status: 'healthy' }
];

const seedDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding...');
        
        await Node.deleteMany({});
        console.log('Cleared existing nodes.');
        
        await Node.insertMany(initialNodes);
        console.log('Database seeded successfully!');
        
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
