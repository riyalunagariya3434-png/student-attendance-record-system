import React from 'react';

const AttendanceStats = ({ records }) => {
  // Logic to calculate overall average
  const total = records.length;
  const present = records.filter(r => r.status === 'Present').length;
  const average = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <div className={`card h-100 shadow-sm border-0 ${average < 75 ? 'bg-light-danger' : 'bg-light-success'}`}>
          <div className="card-body text-center">
            <h6 className="text-muted text-uppercase small fw-bold">Total Monthly Average</h6>
            <h1 className={`display-4 fw-bold ${average < 75 ? 'text-danger' : 'text-success'}`}>
              {average}%
            </h1>
            <p className="small mb-0">
              {average < 75 ? "⚠️ Warning: Attendance below 75%" : "✅ You are in the safe zone"}
            </p>
          </div>
        </div>
      </div>
      
      <div className="col-md-8">
        <div className="card h-100 shadow-sm border-0">
          <div className="card-body d-flex align-items-center justify-content-around">
            <div className="text-center">
              <h3 className="fw-bold">{total}</h3>
              <span className="text-muted small">Total Lectures</span>
            </div>
            <div className="vr"></div>
            <div className="text-center">
              <h3 className="fw-bold text-success">{present}</h3>
              <span className="text-muted small">Attended</span>
            </div>
            <div className="vr"></div>
            <div className="text-center">
              <h3 className="fw-bold text-danger">{total - present}</h3>
              <span className="text-muted small">Absent</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStats;