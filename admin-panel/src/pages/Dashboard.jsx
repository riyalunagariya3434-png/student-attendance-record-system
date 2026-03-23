import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [stats, setStats] = useState({ totalStudents: 0, todayPresent: 0, todayAbsent: 0, totalClasses: 0 });
    const [attendanceLogs, setAttendanceLogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            const resStats = await axios.get('http://localhost:5000/api/admin/dashboard-stats');
            const resLogs = await axios.get('http://localhost:5000/api/admin/attendance-logs');
            
            setStats(resStats.data);
            setAttendanceLogs(resLogs.data);
        } catch (error) {
            console.error("Connection Error:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, subject) => {
        if (window.confirm(`Permanently delete attendance record for ${subject}?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/admin/attendance/${id}`);
                fetchAllData();
            } catch (err) {
                alert("Failed to delete record.");
            }
        }
    };
const handleEdit = async (log) => {
    const targetId = log._id || log.id;
    const currentPresent = log.presentRolls || [];
    
    // Calculate full range (101 to 101 + totalStudents)
    const totalCount = stats.totalStudents || 54; 
    const startRoll = 101;
    const allExpectedRolls = Array.from({ length: totalCount }, (_, i) => startRoll + i);
    
    // Filter to find current Absent students
    const currentAbsent = allExpectedRolls.filter(roll => !currentPresent.includes(roll));

    const displayMessage = 
        `Subject: ${log.subject}\n` +
        `--------------------------------------------------\n` +
        `✅ PRESENT (${currentPresent.length}):\n${currentPresent.sort((a,b)=>a-b).join(", ") || "None"}\n\n` +
        `❌ ABSENT (${currentAbsent.length}):\n${currentAbsent.sort((a,b)=>a-b).join(", ") || "None"}\n` +
        `--------------------------------------------------\n` +
        `Type 'P' to ADD students to Present list\n` +
        `Type 'A' to REMOVE students (Mark Absent):`;

    const mode = prompt(displayMessage, "P");

    if (!mode) return; 
    
    const isAbsentMode = mode.toUpperCase() === 'A';
    const userInput = prompt(`Enter Roll Numbers to ${isAbsentMode ? "REMOVE" : "ADD"}:\n(Example: 101, 105)`);
    
    if (userInput) {
        const rollsArray = userInput.split(",").map(r => parseInt(r.trim())).filter(r => !isNaN(r));

        try {
            const action = isAbsentMode ? 'mark-absent' : 'update-selective';
            const payload = isAbsentMode ? { rollsToRemove: rollsArray } : { newRolls: rollsArray };
            
            // This URL now matches the Backend router.put('/:action/:id')
            const response = await axios.put(`http://localhost:5000/api/admin/attendance/${action}/${targetId}`, payload);

            if (response.data.success) {
                alert("Attendance Updated Successfully!");
                fetchAllData(); 
            }
        } catch (err) {
            alert("Update Failed. Check if Backend is running and routes match.");
        }
    }
};

    const filteredLogs = attendanceLogs.filter(log => 
        log.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // FIXED: Added missing closing braces for reduce function
    const groupedLogs = filteredLogs.reduce((acc, log) => {
        const dateKey = log.date;
        if (!acc[dateKey]) {
            acc[dateKey] = [];
        }
        acc[dateKey].push(log);
        return acc;
    }, {}); // <-- Empty object initial value

    if (loading) return <div className="loading-screen">Syncing Attendance Data...</div>;

    return (
        <div className="elite-dashboard">
            <style>{`
                .elite-dashboard {
                    background: #020617;
                    min-height: 100vh;
                    padding: 40px;
                    color: #f8fafc;
                    font-family: 'Inter', sans-serif;
                }
                .search-bar {
                    background: #1e293b;
                    border: 1px solid #334155;
                    color: white;
                    border-radius: 50px;
                    padding: 10px 25px;
                    width: 300px;
                    outline: none;
                }
                .stat-box {
                    background: rgba(30, 41, 59, 0.5);
                    border: 1px solid #334155;
                    border-radius: 20px;
                    padding: 20px;
                    text-align: center;
                    transition: 0.3s;
                }
                .stat-box:hover { transform: translateY(-5px); border-color: #38bdf8; }
                .record-card {
                    background: #0f172a;
                    border-radius: 20px;
                    border: 1px solid #1e293b;
                    padding: 20px;
                    margin-bottom: 20px;
                }
                .subject-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 15px;
                    background: #1e293b;
                    border-radius: 12px;
                    margin-top: 10px;
                }
                .btn-edit { background: #eab308; color: #000; border: none; padding: 5px 15px; border-radius: 8px; margin-right: 10px; font-weight: 600; cursor: pointer; }
                .btn-delete { background: #ef4444; color: #fff; border: none; padding: 5px 15px; border-radius: 8px; font-weight: 600; cursor: pointer; }
                .loading-screen { display: flex; justify-content: center; align-items: center; height: 100vh; background: #020617; color: #38bdf8; font-size: 1.5rem; }
            `}</style>

            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <h1 className="fw-bold">UniAdmin <span style={{color: '#38bdf8'}}>Elite</span></h1>
                    <div className="d-flex gap-3">
                        <input 
                            type="text" 
                            className="search-bar" 
                            placeholder="Search Subject..." 
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="btn btn-info rounded-pill px-4" onClick={fetchAllData}>Sync Data</button>
                    </div>
                </div>

                <div className="row g-4 mb-5">
                    <div className="col-md-3">
                        <div className="stat-box" style={{borderLeft: '5px solid #3b82f6'}}>
                            <h6>Total Students</h6>
                            <h2 className="fw-bold">{stats.totalStudents}</h2>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="stat-box" style={{borderLeft: '5px solid #10b981'}}>
                            <h6>Present Today</h6>
                            <h2 className="fw-bold">{stats.todayPresent}</h2>
                        </div>
                    </div>
                   <div className="col-md-3">
                    <div className="stat-box" style={{borderLeft: '5px solid #ef4444'}}>
                         <h6>Absent Today</h6>
                        <h2 className="fw-bold">
                     {/* જો value ન હોય તો 0 ગણશે જેથી NaN ન આવે */}
                    {Number(stats.totalStudents || 0) - Number(stats.todayPresent || 0)}
                    </h2>
                    </div>
                    </div>
                    <div className="col-md-3">
                        <div className="stat-box" style={{borderLeft: '5px solid #8b5cf6'}}>
                            <h6>Total Records</h6>
                            <h2 className="fw-bold">{stats.totalClasses}</h2>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {Object.entries(groupedLogs).map(([date, subjects]) => (
                        <div key={date} className="col-lg-6">
                            <div className="record-card">
                                <h5 className="text-info border-bottom pb-2 mb-3">📅 {new Date(date).toDateString()}</h5>
                                {subjects.map((sub, idx) => (
                                    <div key={idx} className="subject-row">
                                        <div>
                                            <div className="fw-bold text-white fs-5">{sub.subject}</div>
                                            <span className="text-success me-3">{sub.presentCount} Present</span>
                                            <span className="text-danger">{Math.max(0, stats.totalStudents - sub.presentCount)} Absent</span>
                                        </div>
                                        <div>
                                            <button onClick={() => handleEdit(sub)} className="btn-edit">Edit</button>
                                            <button onClick={() => handleDelete(sub._id, sub.subject)} className="btn-delete">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;