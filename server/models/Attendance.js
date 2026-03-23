const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    date: { type: String, required: true }, 
    presentRolls: { type: [Number], required: true },
    totalStudents: { type: Number, default: 50 },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);