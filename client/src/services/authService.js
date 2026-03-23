// Mock function to get logged in user info
export const getCurrentUser = () => {
    // In a real app, you would get this from LocalStorage or a Cookie
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('student_attendance_cache');
    window.location.href = '/';
};