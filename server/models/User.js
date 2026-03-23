const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // એડમિન રોલ ઉમેર્યો જેથી ભવિષ્યમાં લોગિનમાં પ્રોબ્લેમ ન થાય
    role: { type: String, enum: ['teacher', 'student', 'admin'], required: true },
    rollNo: { type: Number }
});

module.exports = mongoose.models.User || mongoose.model('User', userSchema);