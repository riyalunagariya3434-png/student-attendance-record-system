import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  // જો યુઝર લોગિન ન હોય તો નેવબાર બતાવવો નહીં
  if (!user) return null;

  const handleLogout = () => {
    // પહેલા હોમ પેજ પર નેવિગેટ કરો
    navigate('/', { replace: true });
    // પછી સ્ટેટ ક્લિયર કરો
    onLogout();
  };

  // Modern Dark Theme Colors
  const bgColor = '#0f172a'; // Deep Slate Background
  const accentColor = '#38bdf8'; // Sky Blue for "Attend"
  const textColor = '#ffffff'; // White for "Uni" and Welcome text

  return (
    <nav className="navbar navbar-expand-lg py-3 shadow-lg" 
         style={{ 
           background: bgColor, 
           width: '100%',
           position: 'sticky',
           top: 0,
           zIndex: 1000,
           borderBottom: `1px solid rgba(255, 255, 255, 0.1)` 
         }}>
      <div className="container-fluid px-4 px-lg-5">
        
        {/* Logo Section */}
        <Link className="navbar-brand d-flex align-items-center" to="/" style={{ textDecoration: 'none' }}>
          <span className="fw-bolder fs-2" style={{ color: textColor, letterSpacing: '-1.5px' }}>
            Uni<span style={{ color: accentColor }}>Attend</span>
          </span>
        </Link>

        {/* Right Section: Welcome, Dashboard Link & Logout */}
        <div className="ms-auto d-flex align-items-center">
          
          {/* --- Dashboard Link Added Here --- */}
          {user.role === 'teacher' && (
            <Link 
              to="/teacher/dashboard" 
              className="btn btn-link text-decoration-none me-3 fw-bold" 
              style={{ color: accentColor, fontSize: '0.95rem' }}
            >
              <i className="fas fa-th-large me-1"></i> DASHBOARD
            </Link>
          )}

          {/* Welcome Message */}
          <div className="me-4 d-none d-md-block border-start ps-3" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
            <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
              Logged in as: 
            </span>
            <span className="ms-2 fw-bold" style={{ color: textColor, textTransform: 'uppercase' }}>
              {user.role}
            </span>
          </div>

          {/* Logout Button */}
          <button 
            onClick={handleLogout} 
            className="btn d-flex align-items-center fw-bold shadow-sm"
            style={{ 
              borderRadius: '6px', 
              backgroundColor: 'rgba(255, 255, 255, 0.1)', 
              color: textColor,
              fontSize: '13px',
              padding: '8px 20px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#ef4444';
              e.currentTarget.style.borderColor = '#ef4444';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            LOGOUT
            <svg className="ms-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;