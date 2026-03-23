import API from './api';

// 1. Teacher: Submit multiple student records at once (Subject-wise)
export const submitBulkAttendance = async (attendanceData) => {
    try {
        const response = await API.post('/attendance/bulk', attendanceData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error("Server error");
    }
};

// 2. Student: Get personal records (Daily, Monthly, Subject-wise)
export const getStudentAttendance = async (studentId) => {
    try {
        const response = await API.get(`/attendance/student/${studentId}`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error("Server error");
    }
};

// 3. Teacher: Get all subjects for the dropdown
export const getAllSubjects = async () => {
    const response = await API.get('/subjects');
    return response.data;
};

// 4. Teacher: Get all students for the bulk list
export const getAllStudents = async () => {
    const response = await API.get('/students');
    return response.data;
};