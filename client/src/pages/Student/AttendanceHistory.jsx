import React, { useState } from 'react';

const AttendanceHistory = () => {
  const [dateFilter, setDateFilter] = useState('');

  return (
    <div className="container">
      <div className="card shadow-sm border-0 p-4">
        <h4>Detailed Attendance History</h4>
        <div className="row mt-3">
          <div className="col-md-4">
            <label className="form-label">Filter by Date</label>
            <input 
              type="date" 
              className="form-control" 
              onChange={(e) => setDateFilter(e.target.value)} 
            />
          </div>
        </div>
        <p className="text-center text-muted mt-5">Select a date to view your specific presence records.</p>
      </div>
    </div>
  );
};

export default AttendanceHistory;