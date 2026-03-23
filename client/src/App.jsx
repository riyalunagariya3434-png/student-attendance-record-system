import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Components
import Navbar from './components/Navbar'; 

// Import pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MarkAttendance from './pages/Teacher/MarkAttendance';
import AttendanceHistory from './pages/Teacher/AttendanceHistory';
import TeacherDashboard from './pages/Teacher/TeacherDashboard';
import StudentDashboard from './pages/Student/StudentDashboard';

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      {/* Navbar માં પણ user પાસ કર્યો છે જેથી લોગિન પછી નામ બતાવી શકાય */}
      <Navbar user={user} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Login Route: onLogin પ્રોપમાં setUser પાસ કર્યો છે */}
        <Route path="/login/:role" element={<Login onLogin={setUser} />} />
        
        <Route path="/register" element={<Register />} />

        {/* --- TEACHER ROUTES --- */}
        <Route 
          path="/teacher/dashboard" 
          element={user?.role === 'teacher' ? <TeacherDashboard user={user} /> : <Navigate to="/" />} 
        />

        <Route 
          path="/teacher/mark-attendance" 
          element={user?.role === 'teacher' ? <MarkAttendance user={user} /> : <Navigate to="/" />} 
        />

        <Route 
          path="/teacher/attendance-history" 
          element={user?.role === 'teacher' ? <AttendanceHistory user={user} /> : <Navigate to="/" />} 
        />

        {/* --- STUDENT ROUTES --- */}
        <Route 
          path="/student/dashboard" 
          element={
            user?.role === 'student' ? (
              // અહીં user={user} પાસ કરવાથી StudentDashboard ને rollNo મળી જશે
              <StudentDashboard user={user} /> 
            ) : (
              <Navigate to="/" />
            )
          } 
        />

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;