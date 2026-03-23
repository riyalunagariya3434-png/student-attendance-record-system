import React from 'react';
import AttendanceRow from './AttendanceRow';

const BulkAttendanceTable = ({ students, attendanceData, onStatusChange, onMarkAllPresent }) => {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
        <h5 className="mb-0 text-primary">Student Enrollment List</h5>
        <button 
          className="btn btn-sm btn-secondary" 
          onClick={onMarkAllPresent}
        >
          Mark All Present
        </button>
      </div>
      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th>Roll No</th>
              <th>Full Name</th>
              <th className="text-end">Attendance Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <AttendanceRow
                key={student._id}
                student={student}
                status={attendanceData[student._id] || 'Absent'}
                onStatusChange={onStatusChange}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BulkAttendanceTable;