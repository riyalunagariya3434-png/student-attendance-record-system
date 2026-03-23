import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MarkAttendance = () => {
    const [selectedSubject, setSelectedSubject] = useState('');
    const [loading, setLoading] = useState(false);
    const [students, setStudents] = useState([]);
    
    const getTodayDate = () => new Date().toISOString().split('T')[0];
    const [date] = useState(getTodayDate());

    useEffect(() => {
        // FontAwesome icons link
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css';
        document.head.appendChild(link);

        const fetchAndSyncStudents = async () => {
            try {
                // 1. એડમિન પેનલમાંથી ડેટા મેળવો
                const res = await axios.get('http://localhost:5000/api/admin/students');
                const dbStudents = res.data;

                // 2. તમારું ફિક્સ 50 વિદ્યાર્થીઓનું સ્ટેટિક લિસ્ટ
                const firstNames = ["Aarav", "Ishani", "Vihaan", "Aditi", "Arjun", "Saanvi", "Rohan", "Ananya"];
                const lastNames = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Reddy", "Mistra", "Kumar"];
                
                let staticList = Array.from({ length: 50 }, (_, i) => ({
                    rollNo: 101 + i,
                    name: `${firstNames[i % 8]} ${lastNames[i % 8]}`,
                    status: ""
                }));

                // 3. LOGIC: સ્ટેટિક 50 તો રહેશે જ, પણ એડમિનના નવા નામો (151, 152...) નીચે ઉમેરાશે
                // આપણે ડેટાબેઝમાંથી ફક્ત એવા જ રોલ નંબર લઈશું જે 150 થી મોટા હોય
                const extraStudents = dbStudents
                    .filter(dbS => dbS.rollNo > 150) 
                    .map(s => ({
                        rollNo: s.rollNo,
                        name: s.name,
                        status: ""
                    }));

                // બંને લિસ્ટને ભેગા કરો
                let finalList = [...staticList, ...extraStudents];

                // રોલ નંબર મુજબ સોર્ટ કરો
                finalList.sort((a, b) => a.rollNo - b.rollNo);
                setStudents(finalList);

            } catch (err) {
                console.error("Sync Error:", err);
                // એરર આવે તો ડિફોલ્ટ 50 બતાવો
                const firstNames = ["Aarav", "Ishani", "Vihaan", "Aditi", "Arjun", "Saanvi", "Rohan", "Ananya"];
                const lastNames = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Reddy", "Mistra", "Kumar"];
                setStudents(Array.from({ length: 50 }, (_, i) => ({
                    rollNo: 101 + i,
                    name: `${firstNames[i % 8]} ${lastNames[i % 8]}`,
                    status: ""
                })));
            }
        };

        fetchAndSyncStudents();
    }, []);

    const presentCount = students.filter(s => s.status === "Present").length;
    const absentCount = students.filter(s => s.status === "Absent").length;

    const handleStatus = (rollNo, status) => {
        setStudents(prev => prev.map(s => s.rollNo === rollNo ? { ...s, status } : s));
    };

    const markBulk = (status) => {
        setStudents(prev => prev.map(s => ({ ...s, status })));
    };

    const handleSubmit = async () => {
        if (!selectedSubject) return alert("⚠️ Please select a subject!");
        setLoading(true);
        const presentRolls = students.filter(s => s.status === "Present").map(s => s.rollNo);
        const payload = { subject: selectedSubject, date: date, presentRolls: presentRolls, totalStudents: students.length };

        try {
            const res = await axios.post('http://localhost:5000/api/attendance/submit', payload);
            if (res.status === 201 || res.status === 200) {
                alert(`✅ Saved Successfully: ${selectedSubject}`);
                setSelectedSubject(''); 
                setStudents(prev => prev.map(s => ({ ...s, status: "" }))); 
            }
        } catch (err) {
            alert("❌ Error: Could not save data.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="portal-viewport">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Poppins:wght@600;800&display=swap');
                .portal-viewport { min-height: 100vh; padding: 40px 20px; font-family: 'Inter', sans-serif; color: #f8fafc; background: linear-gradient(rgba(13, 13, 25, 0.9), rgba(13, 13, 25, 0.9)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab'); background-size: cover; background-position: center; background-attachment: fixed; }
                .main-wrapper { max-width: 1000px; margin: 0 auto; }
                .glass-card { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(15px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 30px; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4); }
                .stat-pill { background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(255, 255, 255, 0.1); padding: 8px 18px; border-radius: 50px; font-weight: 600; font-size: 0.85rem; }
                .subject-select { background: rgba(15, 23, 42, 0.8) !important; color: #fff !important; border: 1px solid rgba(255, 255, 255, 0.2) !important; border-radius: 12px; padding: 12px; }
                .btn-present { border: 1px solid #10b981; color: #10b981; background: transparent; width: 40px; height: 40px; border-radius: 50%; font-weight: bold; transition: 0.3s; }
                .btn-present.active { background: #10b981; color: white; box-shadow: 0 0 15px rgba(16, 185, 129, 0.5); }
                .btn-absent { border: 1px solid #ef4444; color: #ef4444; background: transparent; width: 40px; height: 40px; border-radius: 50%; font-weight: bold; transition: 0.3s; }
                .btn-absent.active { background: #ef4444; color: white; box-shadow: 0 0 15px rgba(239, 68, 68, 0.5); }
                .bulk-btn { background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); color: #cbd5e1; padding: 7px 15px; border-radius: 10px; font-size: 0.8rem; }
                .table-container { background: rgba(0, 0, 0, 0.2); border-radius: 20px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.05); }
                .submit-glow-btn { background: linear-gradient(135deg, #3b82f6, #8b5cf6); border: none; color: white; font-weight: 700; padding: 15px; border-radius: 15px; text-transform: uppercase; transition: 0.4s; }
            `}</style>

            <div className="main-wrapper">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold m-0 text-white" style={{fontFamily: 'Poppins'}}>
                        <i className="fa-solid fa-graduation-cap text-primary me-2"></i>UniAttend <span className="fw-light text-muted">| Faculty</span>
                    </h3>
                    <div className="d-flex gap-2">
                        <div className="stat-pill text-success">P: {presentCount}</div>
                        <div className="stat-pill text-danger">A: {absentCount}</div>
                    </div>
                </div>

                <div className="glass-card mb-4">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-5">
                            <label className="text-muted small mb-2 d-block fw-bold">SUBJECT COURSE</label>
                            <select className="form-select subject-select" value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
                                <option value="">Select Subject...</option>
                                <option value="Node.js">Node.js </option>
                                <option value="Cybersecurity">Cybersecurity </option>
                                <option value="UI/UX Design">UI/UX Design</option>
                                <option value="Cloud Computing">Cloud Computing</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <label className="text-muted small mb-2 d-block fw-bold">DATE</label>
                            <div className="bg-dark p-2 text-center rounded border border-secondary">{date}</div>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <label className="text-muted small mb-2 d-block fw-bold text-center">QUICK ACTIONS</label>
                            <div className="d-flex gap-2 justify-content-center">
                                <button className="bulk-btn" onClick={() => markBulk('Present')}>All P</button>
                                <button className="bulk-btn" onClick={() => markBulk('Absent')}>All A</button>
                                <button className="bulk-btn" onClick={() => markBulk('')}>Reset</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="table-container">
                    <div className="table-responsive" style={{ maxHeight: '420px' }}>
                        <table className="table table-dark table-hover align-middle mb-0">
                            <thead className="sticky-top">
                                <tr style={{background: '#1e293b'}}>
                                    <th className="ps-4 py-3 text-primary">ROLLNo</th>
                                    <th className="py-3">STUDENT NAME</th>
                                    <th className="text-center py-3">STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((s) => (
                                    <tr key={s.rollNo} style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                                        <td className="ps-4 fw-bold">{s.rollNo}</td>
                                        <td className="text-light">{s.name}</td>
                                        <td>
                                            <div className="d-flex justify-content-center gap-3">
                                                <button className={`btn-present ${s.status === 'Present' ? 'active' : ''}`} onClick={() => handleStatus(s.rollNo, 'Present')}>P</button>
                                                <button className={`btn-absent ${s.status === 'Absent' ? 'active' : ''}`} onClick={() => handleStatus(s.rollNo, 'Absent')}>A</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <button className="btn submit-glow-btn w-100 mt-4" onClick={handleSubmit} disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="fa-solid fa-check-circle me-2"></i>}
                    {loading ? "SAVING DATA..." : "Finalize Attendance"}
                </button>
            </div>
        </div>
    );
};

export default MarkAttendance;