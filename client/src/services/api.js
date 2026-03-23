import axios from 'axios';

// Create an instance of axios
const API = axios.create({
    // Vite uses import.meta.env to access .env variables
    // This will pull 'http://localhost:5000/api' from your .env file
    baseURL: import.meta.env.VITE_API_URL || '/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

/**
 * Interceptor for Request (Optional)
 * Useful for adding Authorization tokens in the future
 */
API.interceptors.request.use(
    (config) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Interceptor for Response
 * Handles the "Server Out" logic globally
 */
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (!error.response) {
            // This triggers if the server is completely down (Network Error)
            console.error("🚀 Server is currently unreachable. Using cached data.");
        }
        return Promise.reject(error);
    }
);

export default API;