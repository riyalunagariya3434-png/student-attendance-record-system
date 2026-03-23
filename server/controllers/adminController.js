const path = require('path');
const User = require(path.join(__dirname, '../models/User'));
const Attendance = require(path.join(__dirname, '../models/Attendance'));

// 1. ADMIN: Dashboard Stats (Dynamic)
exports.getDashboardStats = async (req, res) => {
    try {
        // Fetch real count from DB instead of hardcoded numbers
        const totalStudents = await User.countDocuments({ role: 'student' });
        const allAttendance = await Attendance.find();
        
        const today = new Date().toISOString().split('T')[0];
        const todayRecords = allAttendance.filter(r => r.date === today);
        
        let maxPresent = 0;
        todayRecords.forEach(rec => {
            const count = (rec.presentRolls || []).length;
            if (count > maxPresent) maxPresent = count;
        });

        res.status(200).json({
            totalStudents,
            todayPresent: maxPresent,
            todayAbsent: Math.max(0, totalStudents - maxPresent),
            totalClasses: allAttendance.length
        });
    } catch (err) {
        res.status(500).json({ message: "Error syncing data", error: err.message });
    }
};

// 2. TEACHER/ADMIN: Get all students (This is used to display the list to the teacher)
exports.getAllStudents = async (req, res) => {
    try {
        // This ensures teacher fill page and admin list are identical
        const students = await User.find({ role: 'student' }).sort({ rollNo: 1 }).select('-password');
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. ADMIN: Add New Student
exports.addStudent = async (req, res) => {
    try {
        const { name, email, rollNo, password } = req.body;
        const existingUser = await User.findOne({ $or: [{ email }, { rollNo }] });
        
        if (existingUser) {
            return res.status(400).json({ message: "Student with this Email or Roll No already exists" });
        }

        // Default password to rollNo if not provided
        const newUser = new User({ 
            name, 
            email, 
            rollNo, 
            password: password || rollNo.toString(), 
            role: 'student' 
        });
        
        await newUser.save();
        res.status(201).json({ success: true, message: "Student added successfully!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// 4. ADMIN: Remove Student
exports.removeStudent = async (req, res) => {
    try {
        const { id } = req.params; // Using MongoDB ID for accuracy
        await User.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Student removed from system" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 5. STUDENT: Dashboard Logic
exports.getStudentStats = async (req, res) => {
    try {
        const { rollNo, date } = req.query;
        const roll = Number(rollNo);

        const student = await User.findOne({ rollNo: roll, role: 'student' });
        if (!student) return res.status(404).json({ message: "Student not found" });

        const allHistory = await Attendance.find();
        const subjects = [...new Set(allHistory.map(h => h.subject))];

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

        res.json({ name: student.name, stats, dayLog });
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};