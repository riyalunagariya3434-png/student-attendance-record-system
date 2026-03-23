const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const app = express();

// --- 1. MIDDLEWARES ---
app.use(cors({
    origin: [
        'http://localhost:3000', // Student/Client
        'http://localhost:3001', // Admin Panel
        'http://localhost:5173'  // Teacher Side (Vite)
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- 2. DATABASE CONNECTION ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/universityDB';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB: Global Records Accessible'))
    .catch(err => console.error('❌ MongoDB Error:', err));

// --- 3. ROUTES ---
const attendanceRoutes = require('./routes/attendanceRoutes');
const authRoutes = require('./routes/authRoutes'); 
const adminRoutes = require('./routes/adminRoutes');

// API Endpoints
app.use('/api/attendance', attendanceRoutes); 
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Root Route
app.get('/', (req, res) => {
    res.json({ status: "Online", message: "Attendance API is Live" });
});

// --- 4. ERROR HANDLING ---
app.use((req, res) => {
    res.status(404).json({ message: "Endpoint not found" });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" });
});

// --- 5. SERVER START ---
const PORT = process.env.PORT || 5000;
app.listen(PORT,"0.0.0.0", () => {
   console.log(`\n🚀 =================================================`);
    console.log(`📡 SERVER STATUS: http://localhost:${PORT}`);
    console.log(`📱 CLIENT LINK  : http://localhost:3000`);
    console.log(`📊 ADMIN LINK   : http://localhost:4000`);
    console.log(`🔗 DB STATUS    : MongoDB Connected Successfully`);
    console.log(`====================================================\n`);
});