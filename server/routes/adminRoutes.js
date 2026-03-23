const express = require('express');
const router = express.Router();
const path = require('path');

// 1. Import Models
const User = require(path.join(__dirname, '../models/User'));
const Attendance = require(path.join(__dirname, '../models/Attendance'));

// --- Route 1: Add New Student ---
router.post('/students/add', async (req, res) => {
    try {
        const { rollNo, name } = req.body;
        
        const existingStudent = await User.findOne({ rollNo });
        if (existingStudent) {
            return res.status(400).json({ message: "આ રોલ નંબર પહેલેથી રજીસ્ટર છે." });
        }

        const newUser = new User({
            rollNo: Number(rollNo),
            name: name,
            email: `${rollNo}@college.com`, 
            password: rollNo.toString(),     
            role: 'student'
        });

        await newUser.save();
        res.status(201).json({ success: true, message: "Student Added!" });
    } catch (err) {
        res.status(500).json({ error: "વિદ્યાર્થી ઉમેરવામાં ભૂલ આવી: " + err.message });
    }
});

// --- Route 2: Remove Student ---
router.delete('/students/remove/:rollNo', async (req, res) => {
    try {
        const rollNo = Number(req.params.rollNo);
        const result = await User.findOneAndDelete({ rollNo: rollNo });
        if (!result) {
            return res.status(404).json({ message: "વિદ્યાર્થી મળ્યો નથી." });
        }
        res.json({ success: true, message: "Student Removed!" });
    } catch (err) {
        res.status(500).json({ error: "ડિલીટ કરવામાં ભૂલ આવી." });
    }
});

// --- Route 3: Get Active Roll Numbers (Teacher Side Sync માટે) ---
router.get('/active-students', async (req, res) => {
    try {
        const students = await User.find({ role: 'student' }).select('rollNo -_id');
        const rollNos = students.map(s => s.rollNo);
        res.json(rollNos); 
    } catch (err) {
        res.status(500).json({ error: "Active students fetch error" });
    }
});

// --- Route 4: Dashboard Analytics ---
router.get('/dashboard-stats', async (req, res) => {
    try {
        const allLogs = await Attendance.find();
        
        // ૧. આજની તારીખ (તમારા ફોર્મેટ મુજબ YYYY-MM-DD)
        const todayStr = new Date().toISOString().split('T')[0];
        
        // ૨. આજની એટેન્ડન્સ શોધો
        const todayRecord = await Attendance.findOne({ date: todayStr }).sort({ timestamp: -1 });

        // ૩. બધા રેકોર્ડ્સમાંથી મેક્સિમમ રોલ નંબર શોધીને Total Students ગણો (જો 53 હોય તો)
        let maxRoll = 50; 
        allLogs.forEach(log => {
            if(log.presentRolls.length > 0) {
                const currentMax = Math.max(...log.presentRolls);
                if(currentMax > maxRoll) maxRoll = currentMax;
            }
        });
        
        // જો રોલ નંબર 101 થી શરૂ થતા હોય તો: (maxRoll - 100)
        const calculatedTotal = maxRoll > 100 ? (maxRoll - 100) : maxRoll;

        res.json({
            totalStudents: calculatedTotal,
            todayPresent: todayRecord ? todayRecord.presentRolls.length : 0,
            totalClasses: allLogs.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// --- Route 5: Fetch All Students (Full Details) ---
router.get('/students', async (req, res) => {
    try {
        const students = await User.find({ role: 'student' }).sort({ rollNo: 1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: "વિદ્યાર્થીઓ લોડ કરવામાં ભૂલ આવી" });
    }
});

// --- Route 6: Fetch Attendance Logs ---
router.get('/attendance-logs', async (req, res) => {
    try {
        const logs = await Attendance.find().sort({ date: -1 });
        const mapped = logs.map(log => ({
            _id: log._id,
            date: log.date,
            subject: log.subject,
            presentRolls: (log.presentRolls || []).sort((a,b) => a-b),
            presentCount: (log.presentRolls || []).length
        }));
        res.json(mapped);
    } catch (err) { res.status(500).json({ error: "Fetch failed" }); }
});



// ૧. એટેન્ડન્સ અપડેટ કરવા માટે
// Updated Backend Route in your Express router file
router.put('/attendance/:action/:id', async (req, res) => {
    try {
        const { id, action } = req.params;
        const currentRecord = await Attendance.findById(id);

        if (!currentRecord) {
            return res.status(404).json({ success: false, message: "Record not found" });
        }

        let updatedRolls = [...currentRecord.presentRolls];

        if (action === 'update-selective') {
            // Add new rolls, avoiding duplicates
            const { newRolls } = req.body;
            updatedRolls = Array.from(new Set([...updatedRolls, ...newRolls]));
        } 
        else if (action === 'mark-absent') {
            // Remove specific rolls
            const { rollsToRemove } = req.body;
            updatedRolls = updatedRolls.filter(roll => !rollsToRemove.includes(roll));
        }

        const updated = await Attendance.findByIdAndUpdate(
            id,
            { presentRolls: updatedRolls },
            { new: true }
        );

        res.json({ success: true, data: updated });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ૨. એટેન્ડન્સ ડીલીટ કરવા માટે
router.delete('/attendance/:id', async (req, res) => {
    try {
        await Attendance.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Deleted successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// --- Route 8: Student Report ---
router.get('/report/:rollNo', async (req, res) => {
    try {
        const { rollNo } = req.params;
        const targetRoll = Number(rollNo);

        // ૧. નામ મેળવો: પહેલા ડેટાબેઝ (User Collection) માં ચેક કરો
        let student = await User.findOne({ rollNo: targetRoll });
        let studentName = student ? student.name : null;

        // ૨. જો ડેટાબેઝમાં નામ ન હોય (૧૦૧-૧૫૦ માટે), તો સ્ટેટિક લોજિક વાપરો
        if (!studentName) {
            const firstNames = ["Aarav", "Ishani", "Vihaan", "Aditi", "Arjun", "Saanvi", "Rohan", "Ananya"];
            const lastNames = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Reddy", "Mishra", "Kumar"];
            const index = (targetRoll - 101) % 8;
            studentName = (targetRoll >= 101 && targetRoll <= 150) 
                ? `${firstNames[index]} ${lastNames[index]}` 
                : `Student ${targetRoll}`;
        }

        // ૩. એટેન્ડન્સ ફેચ કરો (Attendances Collection માંથી)
        const allAttendance = await Attendance.find();

        const subjects = ["Node.js", "Cybersecurity", "UI/UX Design", "Cloud Computing"];
        const attendanceData = subjects.map(sub => {
            const subjectRecords = allAttendance.filter(r => r.subject === sub);
            const attendedCount = subjectRecords.filter(r => 
                r.presentRolls && r.presentRolls.includes(targetRoll)
            ).length;

            return {
                subject: sub,
                total: subjectRecords.length,
                attended: attendedCount
            };
        });

        res.json({
            studentName: studentName,
            attendance: attendanceData
        });

    } catch (err) {
        res.status(500).json({ error: "Backend error: " + err.message });
    }
});
module.exports = router;