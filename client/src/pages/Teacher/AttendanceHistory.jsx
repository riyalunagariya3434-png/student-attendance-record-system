import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AttendanceHistory = () => {
  const [archives, setArchives] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        // Ensure this URL matches your backend route for getArchive
        const res = await axios.get('http://localhost:5000/api/attendance/archive'); 
        setArchives(res.data);
      } catch (err) {
        console.error("Failed to load archives:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filteredData = selectedSubject === 'All' 
    ? archives 
    : archives.filter(item => item.subject === selectedSubject);

  return (
    <div className="archive-view" style={{ background: '#020205', minHeight: '100vh', color: '#fff', padding: '40px' }}>
      <div className="container">
        <div className="header-box d-flex justify-content-between align-items-center mb-5">
           <h2 className="text-neon-cyan">FACULTY <span style={{color: '#ff00ff'}}>ARCHIVES</span></h2>
           
           <select 
             className="form-select bg-dark text-info border-info w-25"
             value={selectedSubject}
             onChange={(e) => setSelectedSubject(e.target.value)}
           >
             <option value="All">All Subjects</option>
             <option value="Node.js">Node.js</option>
             <option value="Cybersecurity">Cybersecurity</option>
             <option value="Cloud Computing">Cloud Computing</option>
             <option value="UI/UX Design">UI/UX Design</option>
           </select>
        </div>

        <div className="table-container" style={{ background: '#0a0a0f', borderRadius: '15px', padding: '20px', border: '1px solid #1e293b' }}>
          {loading ? (
            <div className="text-center p-5 text-info">LOADING ARCHIVE DATA...</div>
          ) : (
            <table className="table table-dark table-hover">
              <thead>
                <tr className="text-info">
                  <th>ROLL NO</th>
                  <th>SUBJECT</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? filteredData.map((row, i) => (
                  <tr key={i}>
                    <td className="fw-bold">{row.rollNo}</td>
                    <td>{row.subject}</td>
                    <td>{row.date}</td>
                    <td className="text-success fw-bold">{row.status.toUpperCase()}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="4" className="text-center py-5 text-muted">No records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendanceHistory;