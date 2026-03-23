const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Ensure this path matches your folder structure
const bcrypt = require('bcryptjs');

// --- LOGIN ROUTE (Fixes 'Route not found') ---
router.post('/login', async (req, res) => {
    try {
        const { email, password, role } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "User not found. Please register first." });
        }

        // Verify the role matches the portal (Teacher vs Student)
        if (user.role !== role) {
            return res.status(403).json({ message: `Access denied. This is the ${role} login.` });
        }

        // Check password using bcrypt
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // Send back user details for the frontend to use
        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                rollNo: user.rollNo
            }
        });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
});

// --- REGISTER ROUTE ---
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role, rollNo } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role,
            rollNo: role === 'student' ? rollNo : undefined
        });

        await newUser.save();
        res.status(201).json({ success: true, message: "Registered successfully!" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;