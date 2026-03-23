import React, { useState } from 'react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import GlassCard from '../components/GlassCard';

const EditAttendance = () => {
    const [rollNo, setRollNo] = useState('');
    const [loading, setLoading] = useState(false);
    const [studentData, setStudentData] = useState(null);

    // --- Core Function: Fetch from Database ---
    const fetchReport = async () => {
        // 1. Validation: Ensure the Roll Number field is not empty
        if (!rollNo) {
            return alert("Please enter a Roll Number.");
        }

        setLoading(true);
        setStudentData(null); // Clear previous results

        try {
            const cleanRollNo = rollNo.trim();
            // 2. API Call: Fetching student report from the backend
            // This URL must match your backend route (e.g., app.use('/api/admin', adminRoutes))
            const response = await axios.get(`http://localhost:5000/api/admin/report/${cleanRollNo}`);
            
            // 3. Success: Update state with data from MongoDB (Name and Attendance)
            if (response.data) {
                setStudentData(response.data);
            }
        } catch (error) {
            // 4. Error Handling: Log the error and notify the user
            console.error("Error: Route not found or student not present in Database", error);
            alert("Record not found. Please ensure the backend server is running and the Roll Number is correct.");
        } finally {
            // 5. Cleanup: Stop loading
            setLoading(false);
        }
    };

    // --- PDF Generation Logic ---
    const generatePDF = (data, currentRoll) => {
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.setTextColor(40);
        doc.text("UniAttend - Student Attendance Report", 14, 22);
        
        doc.setFontSize(12);
        doc.text(`Student Name: ${data.studentName}`, 14, 35);
        doc.text(`Roll Number: ${currentRoll}`, 14, 42);
        doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 14, 49);

        const tableRows = data.attendance.map(item => [
            item.subject,
            item.total,
            item.attended,
            `${item.total > 0 ? ((item.attended / item.total) * 100).toFixed(2) : 0}%`
        ]);

        autoTable(doc, {
            head: [["Subject", "Total Lectures", "Attended", "Percentage"]],
            body: tableRows,
            startY: 55,
            theme: 'striped',
            headStyles: { fillColor: [37, 99, 235] }
        });

        doc.save(`${data.studentName}_Attendance_Report.pdf`);
    };

    // --- UI Styles ---
    const styles = {
        container: { animation: 'fadeIn 0.6s ease-out' },
        profileHeader: {
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px'
        },
        progressBarContainer: {
            background: 'rgba(255, 255, 255, 0.1)',
            height: '8px',
            borderRadius: '10px',
            overflow: 'hidden',
            width: '100%',
            marginTop: '8px'
        },
        progressBarFill: (percent) => ({
            width: `${percent}%`,
            height: '100%',
            background: percent >= 75 ? '#22c55e' : percent >= 50 ? '#f59e0b' : '#ef4444',
            borderRadius: '10px',
            transition: 'width 1s ease-in-out',
            boxShadow: percent > 0 ? '0 0 10px rgba(0,0,0,0.2)' : 'none'
        })
    };

    return (
        <div className="container py-5" style={styles.container}>
            <style>{`
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>

            <h2 className="text-white fw-bold mb-4">Attendance Dashboard</h2>

            <div className="row g-4">
                {/* Search Box */}
                <div className="col-md-4">
                    <GlassCard title="Search Student">
                        <div className="mt-3">
                            <label className="text-muted small mb-2">Student Roll Number</label>
                            <input 
                                type="text" 
                                className="form-control bg-dark text-white border-secondary mb-3" 
                                placeholder="e.g. 101, 151"
                                value={rollNo}
                                onChange={(e) => setRollNo(e.target.value)}
                            />
                            <button className="btn btn-primary w-100 fw-bold py-2" onClick={fetchReport} disabled={loading}>
                                {loading ? 'Fetching...' : 'Generate Report'}
                            </button>
                        </div>
                    </GlassCard>
                </div>

                {/* Report Display Area */}
                <div className="col-md-8">
                    {studentData ? (
                        <GlassCard title="Attendance Overview">
                            <div className="p-3 mb-4 d-flex justify-content-between align-items-center" style={styles.profileHeader}>
                                <div>
                                    <h4 className="text-white mb-1">{studentData.studentName}</h4>
                                    <p className="text-info small mb-0">ROLL NO: {rollNo}</p>
                                </div>
                                <div className="text-end">
                                    <span className="badge bg-success">Live DB Sync</span>
                                </div>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-dark table-borderless">
                                    <thead>
                                        <tr className="border-bottom border-secondary text-muted">
                                            <th>SUBJECT</th>
                                            <th>PROGRESS</th>
                                            <th className="text-end">STATS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {studentData.attendance.map((item, idx) => {
                                            const percent = item.total > 0 ? (item.attended / item.total) * 100 : 0;
                                            return (
                                                <tr key={idx}>
                                                    <td className="py-3 text-white">{item.subject}</td>
                                                    <td style={{ width: '45%' }}>
                                                        <div style={styles.progressBarContainer}>
                                                            <div style={styles.progressBarFill(percent)}></div>
                                                        </div>
                                                    </td>
                                                    <td className="text-end fw-bold">
                                                        <span className="text-info">{percent.toFixed(1)}%</span>
                                                        <div className="text-muted small fw-normal">{item.attended}/{item.total}</div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            <button 
                                className="btn btn-primary w-100 mt-3 py-2 fw-bold" 
                                onClick={() => generatePDF(studentData, rollNo)}
                            >
                                <i className="fa-solid fa-file-pdf me-2"></i> Download PDF Report
                            </button>
                        </GlassCard>
                    ) : (
                        <div className="text-center p-5 border border-secondary border-dashed rounded" style={{borderStyle: 'dashed'}}>
                            <p className="text-muted">Enter a roll number and click generate to view database attendance.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EditAttendance;