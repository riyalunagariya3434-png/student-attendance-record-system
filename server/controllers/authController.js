const User = require('../models/Userjs'); // Ensure the path is correct
const bcrypt = require('bcryptjs');

// POST: Login functionality
exports.login = async (req, res) => {
    try {
        // 1. Change 'username' to 'email' to match your Login.jsx state
        // 2. Add 'role' to verify the user is logging into the right portal
        const { email, password, role } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // 3. Check if the user's role matches the portal (Teacher vs Student)
        if (user.role !== role) {
            return res.status(403).json({ message: `Access denied. This is the ${role} portal.` });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // Initialize Session
        req.session.userId = user._id;
        req.session.role = user.role;

        // 4. Return the full user object so the Frontend can navigate correctly
        res.status(200).json({ 
            message: "Login successful", 
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                rollNo: user.rollNo // Critical for student stats
            }
        });
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ error: err.message });
    }
};

// GET: Logout functionality
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) return res.status(500).json({ message: "Could not log out." });
        res.clearCookie('connect.sid'); // Clear the session cookie
        res.status(200).json({ message: "Logged out successfully." });
    });
};