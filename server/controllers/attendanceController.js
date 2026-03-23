const Attendance = require('../models/Attendance');
const User = require('../models/user'); 

// 1. TEACHER: Submit Attendance
exports.submitAttendance = async (req, res) => {
    try {
        const { subject, date, presentRolls, totalStudents } = req.body;
        const record = await Attendance.findOneAndUpdate(
            { subject, date },
            { presentRolls, totalStudents, timestamp: new Date() },
            { upsert: true, new: true }
        );
        res.status(201).json({ success: true, data: record });
    } catch (err) {
        res.status(500).json({ message: "Error saving attendance" });
    }
};

// 2. ADMIN & FACULTY: Fetch and Flatten records
// Make sure your route calls 'getArchive'
exports.getArchive = async (req, res) => {
    try {
        const records = await Attendance.find().sort({ date: -1 });
        
        let archiveList = [];
        
        // Flattening logic: This turns 1 class record into multiple student rows
        records.forEach(doc => {
            doc.presentRolls.forEach(roll => {
                archiveList.push({
                    _id: doc._id + roll, // Unique key for React
                    rollNo: roll,
                    subject: doc.subject,
                    date: doc.date,
                    status: "Present"
                });
            });
        });

        // Debugging: This will show in your terminal if data is being found
        console.log(`Sending ${archiveList.length} flattened records to Admin`);
        
        res.status(200).json(archiveList);
    } catch (err) {
        res.status(500).json({ message: "Error fetching archive", error: err.message });
    }
};

// 3. STUDENT DASHBOARD
exports.getStudentStats = async (req, res) => {
    try {
        const { rollNo, date } = req.query;
        const roll = Number(rollNo);

        const student = await User.findOne({ rollNo: roll });
        const studentName = student ? student.name : "Student Not Found";

        const allHistory = await Attendance.find();
        const subjects = ["Node.js", "Cybersecurity", "UI/UX Design", "Cloud Computing"];

        const stats = subjects.map(sub => {
            const subjectSessions = allHistory.filter(h => h.subject === sub);
            const attended = subjectSessions.filter(s => s.presentRolls.includes(roll)).length;
            return {
                subject: sub,
                total: subjectSessions.length,
                attended: attended
            };
        });

        const dayLog = allHistory
            .filter(h => h.date === date)
            .map(h => ({
                subject: h.subject,
                status: h.presentRolls.includes(roll) ? "Present" : "Absent"
            }));

        res.json({ name: studentName, stats, dayLog });
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};