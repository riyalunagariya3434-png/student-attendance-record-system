import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Pages
import Dashboard from './pages/Dashboard';
import ManageStudents from './pages/ManageStudents';
import EditAttendance from './pages/EditAttendance';
import Login from './pages/Login';

// CSS
import './App.css';

function App() {
  // Authentication State: Logic to check if user is already logged in
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("adminAuth") === "true";
  });

  return (
    <Router>
      <Routes>
        {/* UNAUTHENTICATED ROUTE: User must see Login first */}
        {!isAuthenticated ? (
          <>
            <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          /* PROTECTED ROUTES: Layout with Sidebar and adjusted Content Area */
          <Route
            path="/*"
            element={
              <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh', background: '#020617' }}>
                
                {/* 1. Sidebar: Fixed at 260px (Width based on your screenshots) */}
                <Sidebar /> 
                
                {/* 2. Main Viewport: Pushed to the right so Sidebar doesn't cover it */}
                <div className="main-viewport" style={{ 
                    flex: 1, 
                    marginLeft: '260px', // Matches sidebar width to prevent overlap
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                  
                  {/* Navbar receives the logout function */}
                  <Navbar setIsAuthenticated={setIsAuthenticated} />
                  
                  {/* Dashboard/Content Area */}
                  <div className="content-container p-4">
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/students" element={<ManageStudents />} />
                      <Route path="/attendance" element={<EditAttendance />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </div>
                </div>
              </div>
            }
          />
        )}
      </Routes>
    </Router>
  );
}

export default App;