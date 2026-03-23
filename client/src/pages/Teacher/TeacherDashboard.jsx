import React from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>
        {`
          /* Hide Navbar for full-screen portal feel */
          nav { display: none !important; }

          .full-page-dashboard {
            position: relative;
            min-height: 100vh;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background: #000;
          }

          /* Animated Background Image */
          .bg-animated-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format'); 
            background-size: cover;
            background-position: center;
            filter: brightness(0.3);
            animation: slowZoom 20s ease-in-out infinite alternate;
            z-index: 1;
          }

          @keyframes slowZoom {
            from { transform: scale(1); }
            to { transform: scale(1.15); }
          }

          .dashboard-content {
            position: relative;
            z-index: 10;
            width: 100%;
          }

          /* Glassmorphism Cards with Neon Border */
          .option-card {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            padding: 50px 30px;
            transition: all 0.4s ease;
            text-align: center;
          }

          .option-card:hover {
            transform: translateY(-15px);
            background: rgba(255, 255, 255, 0.1);
            border-color: #db2777; /* Pink Border on Hover */
            box-shadow: 0 20px 40px rgba(219, 39, 119, 0.2);
          }

          .main-heading {
            font-size: 3.5rem;
            font-weight: 900;
            color: white;
            letter-spacing: -1px;
            margin-bottom: 10px;
            text-shadow: 0 10px 20px rgba(0,0,0,0.5);
          }

          .cyber-btn {
            background: linear-gradient(90deg, #7c3aed, #db2777);
            border: none;
            color: white;
            font-weight: bold;
            padding: 14px 28px;
            border-radius: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: 0.3s;
          }

          .cyber-btn:hover {
            box-shadow: 0 0 20px rgba(219, 39, 119, 0.6);
            transform: scale(1.05);
          }
        `}
      </style>

      <div className="full-page-dashboard">
        <div className="bg-animated-image"></div>

        <div className="dashboard-content container">
          <div className="text-center mb-5">
            <h1 className="main-heading">FACULTY <span style={{color: '#db2777'}}>PORTAL</span></h1>
           </div>

          <div className="row justify-content-center g-4">
            {/* Mark Attendance Card */}
            <div className="col-md-5">
              <div className="option-card" onClick={() => navigate('/teacher/mark-attendance')} style={{ cursor: 'pointer' }}>
                <div className="fs-1 mb-3">🚀</div>
                <h2 className="text-white fw-bold mb-3">Live Session</h2>
                <p className="text-light opacity-50 mb-4">Launch the attendance module to record student presence for the current session.</p>
                <button className="cyber-btn w-100">LAUNCH SCANNER</button>
              </div>
            </div>

            {/* View History Card */}
            <div className="col-md-5">
              <div className="option-card" onClick={() => navigate('/teacher/attendance-history')} style={{ cursor: 'pointer' }}>
                <div className="fs-1 mb-3">💎</div>
                <h2 className="text-white fw-bold mb-3">Insight Center</h2>
                <p className="text-light opacity-50 mb-4">Analyze and review all previous attendance records and statistical reports.</p>
                <button className="btn btn-outline-light w-100 py-3 fw-bold" style={{ borderRadius: '12px' }}>
                  VIEW ARCHIVE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeacherDashboard;