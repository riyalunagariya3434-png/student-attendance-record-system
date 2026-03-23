import React from 'react';

const SubjectSelector = ({ subjects, selectedSubject, onSubjectChange, selectedDate, onDateChange }) => {
  return (
    <div className="card shadow-sm mb-4 border-0 bg-light">
      <div className="card-body">
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-bold">Select Subject</label>
            <select 
              className="form-select" 
              value={selectedSubject} 
              onChange={(e) => onSubjectChange(e.target.value)}
            >
              <option value="">-- Choose Subject --</option>
              {subjects.map(sub => (
                <option key={sub._id} value={sub._id}>{sub.name} ({sub.code})</option>
              ))}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Date</label>
            <input 
              type="date" 
              className="form-select" 
              value={selectedDate}
              onChange={(e) => onDateChange(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectSelector;