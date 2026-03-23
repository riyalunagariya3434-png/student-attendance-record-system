import React from 'react';

const DailyAttendanceLog = ({ records }) => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white">
        <h5 className="mb-0">Recent Activity (Daily Log)</h5>
      </div>
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Date</th>
              <th>Subject</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, index) => (
              <tr key={index}>
                <td>{new Date(rec.date).toLocaleDateString()}</td>
                <td>{rec.subjectId?.name}</td>
                <td>
                  <span className={`badge rounded-pill ${rec.status === 'Present' ? 'bg-success' : 'bg-danger'}`}>
                    {rec.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DailyAttendanceLog;