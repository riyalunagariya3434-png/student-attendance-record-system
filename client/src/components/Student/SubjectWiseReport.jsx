import React from 'react';

const SubjectWiseReport = ({ records }) => {
  // Grouping records by Subject
  const subjectMap = records.reduce((acc, curr) => {
    const subName = curr.subjectId?.name || "General";
    if (!acc[subName]) acc[subName] = { present: 0, total: 0 };
    acc[subName].total += 1;
    if (curr.status === 'Present') acc[subName].present += 1;
    return acc;
  }, {});

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-white">
        <h5 className="mb-0">Subject-wise Analysis</h5>
      </div>
      <div className="card-body p-0">
        <ul className="list-group list-group-flush">
          {Object.keys(subjectMap).map((sub) => {
            const perc = ((subjectMap[sub].present / subjectMap[sub].total) * 100).toFixed(0);
            return (
              <li key={sub} className="list-group-item d-flex justify-content-between align-items-center p-3">
                <div>
                  <div className="fw-bold">{sub}</div>
                  <small className="text-muted">{subjectMap[sub].present}/{subjectMap[sub].total} Lectures</small>
                </div>
                <div className="text-end" style={{width: '100px'}}>
                  <div className="fw-bold">{perc}%</div>
                  <div className="progress" style={{ height: '6px' }}>
                    <div 
                      className={`progress-bar ${perc < 75 ? 'bg-danger' : 'bg-primary'}`} 
                      style={{ width: `${perc}%` }}
                    ></div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default SubjectWiseReport;