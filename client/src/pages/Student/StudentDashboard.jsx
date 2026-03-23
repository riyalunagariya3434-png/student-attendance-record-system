import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentDashboard = ({ user }) => {
  const rollNo = user?.rollNo || '';
  
  // શરૂઆતમાં પ્રોપ્સમાંથી નામ લો, પણ પછી ડેટાબેઝમાંથી અપડેટ કરો
  const [studentName, setStudentName] = useState(user?.name || 'Student');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState([]); 
  const [dailyStatus, setDailyStatus] = useState([]); 

  // --- નવું ફંક્શન: ડેટાબેઝમાંથી વિદ્યાર્થીનું નામ મેળવવા માટે ---
  const fetchStudentInfo = async () => {
    try {
      // તમામ વિદ્યાર્થીઓની યાદી મેળવો (જેમાં તમે ManageStudents માં એડ કર્યા છે)
      const res = await axios.get('http://localhost:5000/api/admin/students');
      const dbStudents = res.data;
      
      // આ રોલ નંબર વાળો વિદ્યાર્થી શોધો
      const currentStudent = dbStudents.find(s => s.rollNo === Number(rollNo));
      
      if (currentStudent) {
        setStudentName(currentStudent.name);
      } else {
        // જો ડેટાબેઝમાં ના હોય તો સ્ટેટિક લોજિક (101-150 માટે)
        const firstNames = ["Aarav", "Ishani", "Vihaan", "Aditi", "Arjun", "Saanvi", "Rohan", "Ananya"];
        const lastNames = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Reddy", "Mishra", "Kumar"];
        const index = (Number(rollNo) - 101) % 8;
        
        if (Number(rollNo) >= 101 && Number(rollNo) <= 150) {
          setStudentName(`${firstNames[index]} ${lastNames[index]}`);
        }
      }
    } catch (err) {
      console.error("Error fetching student name from DB:", err);
    }
  };

  useEffect(() => {
    if (rollNo) {
      fetchStudentInfo(); // નામ અપડેટ કરો
      fetchAttendanceData(); // હાજરીનો ડેટા લો
    }
  }, [selectedDate, rollNo]);

  const fetchAttendanceData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/attendance/student-stats`, {
        params: { rollNo: Number(rollNo), date: selectedDate },
        withCredentials: true
      });
      if (res.data) {
        setReport(res.data.stats || []);      
        setDailyStatus(res.data.dayLog || []); 
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-viewport">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Poppins:wght@500;700&display=swap');

        .main-viewport {
          min-height: 100vh;
          padding: 40px 0;
          font-family: 'Inter', sans-serif;
          color: #e2e8f0;
          background: linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.85)), 
                      url('https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2040&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 25px;
          margin-bottom: 24px;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
        }

        .text-highlight { color: #60a5fa; font-family: 'Poppins', sans-serif; }
        .text-accent { color: #f472b6; font-family: 'Poppins', sans-serif; }
        .text-muted-custom { color: #94a3b8; font-size: 0.9rem; }

        .custom-progress-bg {
          height: 10px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          margin-top: 10px;
        }

        .custom-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }

        .date-input {
          background: rgba(255, 255, 255, 0.05) !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          color: white !important;
          border-radius: 10px;
          padding: 8px 15px;
        }

        .status-pill {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        .status-present { background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid #22c55e; }
        .status-absent { background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid #ef4444; }
      `}</style>

      <div className="container">
        {/* Header */}
        <div className="glass-card d-flex flex-wrap justify-content-between align-items-center">
          <div>
            <h4 className="text-highlight mb-1" style={{fontWeight: 700}}>DASHBOARD</h4>
            <p className="text-muted-custom mb-0">Welcome back, <span className="text-white fw-bold">{studentName}</span></p>
          </div>
          <div className="mt-3 mt-md-0">
            <input 
              type="date" 
              className="form-control date-input" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)} 
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-3 text-muted-custom">Loading Secure Data...</p>
          </div>
        ) : (
          <div className="row">
            {/* Student Profile Info */}
            <div className="col-12">
              <div className="glass-card border-start border-4 border-primary">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h2 className="text-white fw-bold mb-1" style={{fontFamily: 'Poppins'}}>{studentName}</h2>
                    <p className="text-muted-custom mb-0">Roll Number: <span className="text-highlight">{rollNo}</span> | Computer Application</p>
                  </div>
                  <div className="col-md-4 text-md-end mt-3 mt-md-0">
                    <div className="d-inline-block text-center">
                      <span className="text-muted-custom d-block">Average Attendance</span>
                      <h2 className="text-accent fw-bold mb-0" style={{fontSize: '2.5rem'}}>
                        {report.length > 0 
                          ? (report.reduce((acc, c) => acc + (c.total > 0 ? (c.attended/c.total)*100 : 0), 0) / report.length).toFixed(1) 
                          : '0'}%
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Log */}
            <div className="col-lg-4">
              <h6 className="text-muted-custom mb-3 fw-bold">ACTIVITY LOG: {selectedDate}</h6>
              {dailyStatus.length > 0 ? dailyStatus.map((item, i) => (
                <div key={i} className="glass-card p-3 mb-2 d-flex justify-content-between align-items-center">
                  <span className="fw-semibold">{item.subject}</span>
                  <span className={`status-pill ${item.status === 'Present' ? 'status-present' : 'status-absent'}`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              )) : (
                <div className="glass-card text-center text-muted-custom">No logs available.</div>
              )}
            </div>

            {/* Subject-wise Statistics */}
            <div className="col-lg-8">
              <h6 className="text-muted-custom mb-3 fw-bold">SUBJECT WISE ANALYTICS</h6>
              <div className="row">
                {report.map((item, idx) => {
                  const pct = item.total > 0 ? Math.round((item.attended/item.total)*100) : 0;
                  return (
                    <div key={idx} className="col-md-6">
                      <div className="glass-card">
                        <div className="d-flex justify-content-between">
                          <span className="fw-bold">{item.subject}</span>
                          <span className="text-highlight fw-bold">{pct}%</span>
                        </div>
                        <div className="custom-progress-bg">
                          <div className="custom-progress-fill" style={{ width: `${pct}%` }}></div>
                        </div>
                        <div className="d-flex justify-content-between mt-3">
                          <small className="text-muted-custom">Attended: {item.attended}</small>
                          <small className="text-muted-custom">Total: {item.total}</small>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;