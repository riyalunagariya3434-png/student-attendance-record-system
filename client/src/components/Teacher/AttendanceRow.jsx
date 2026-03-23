import React from 'react';

const AttendanceRow = ({ student, status, onStatusChange }) => {
  return (
    <tr className="align-middle">
      <td className="fw-bold text-secondary">{student.rollNo}</td>
      <td>{student.name}</td>
      <td className="text-end">
        <div className="btn-group" role="group" aria-label="Attendance Status">
          {/* Present Option */}
          <input
            type="radio"
            className="btn-check"
            name={`status-${student._id}`}
            id={`present-${student._id}`}
            autoComplete="off"
            checked={status === 'Present'}
            onChange={() => onStatusChange(student._id, 'Present')}
          />
          <label className="btn btn-outline-success px-4" htmlFor={`present-${student._id}`}>
            P
          </label>

          {/* Absent Option */}
          <input
            type="radio"
            className="btn-check"
            name={`status-${student._id}`}
            id={`absent-${student._id}`}
            autoComplete="off"
            checked={status === 'Absent'}
            onChange={() => onStatusChange(student._id, 'Absent')}
          />
          <label className="btn btn-outline-danger px-4" htmlFor={`absent-${student._id}`}>
            A
          </label>
        </div>
      </td>
    </tr>
  );
};

export default AttendanceRow;