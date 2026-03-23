import axios from 'axios';

// 1. Set the Base URL for your Backend Server
const API_URL = "http://localhost:5000/api/admin";

// 2. Create an Axios Instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

/* --- STUDENT & TEACHER MANAGEMENT SERVICES --- */

// Fetch all users based on type (student/teacher)
export const fetchUsers = (type) => api.get(`/users/${type}`);

// Add a new user (Student or Teacher)
export const addUser = (userData) => api.post('/users/add', userData);

// Delete a user by ID
export const deleteUser = (type, id) => api.delete(`/users/${type}/${id}`);


/* --- ATTENDANCE & REPORT SERVICES --- */

// Fetch attendance report for a specific roll number
export const getAttendanceReport = (rollNo) => api.get(`/report/${rollNo}`);

// Fetch overall stats for Dashboard
export const getDashboardStats = () => api.get('/dashboard-stats');


/* --- AUTHENTICATION SERVICES --- */

// Admin Login (Optional: if you want to verify credentials via Backend)
export const adminLogin = (credentials) => api.post('/login', credentials);

export default api;