const express = require('express');
const router = express.Router();
// કંટ્રોલર ફાઈલને ઈમ્પોર્ટ કરો
const attendanceController = require('../controllers/attendanceController');

// ખાતરી કરો કે આ બંને ફંક્શન કંટ્રોલર ફાઈલમાં 'exports.name' તરીકે વ્યાખ્યાયિત છે
router.post('/submit', attendanceController.submitAttendance);
router.get('/student-stats', attendanceController.getStudentStats);


// This maps: http://localhost:5000/api/attendance/archive -> getArchive function
router.get('/archive', attendanceController.getArchive);
module.exports = router;

