import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setIsAuthenticated }) => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const adminEmail = "admin@gmail.com";
        const adminPassword = "admin123";

        if (credentials.email === adminEmail && credentials.password === adminPassword) {
            localStorage.setItem("adminAuth", "true");
            setIsAuthenticated(true);
            navigate("/");
        } else {
            alert("Invalid Credentials! Please check Email or Password.");
        }
    };

    return (
        <div className="login-page">
            {/* Background Image Layer */}
            <div className="bg-image-container"></div>
            {/* Dark Overlay to make text readable */}
            <div className="bg-overlay"></div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

                .login-page {
                    height: 100vh;
                    width: 100vw;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'Poppins', sans-serif;
                    position: relative;
                    overflow: hidden;
                    background: #000; /* Fallback color */
                }

                .bg-image-container {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    /* Use your preferred image URL below */
                    background-image: url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop');
                    background-size: cover;
                    background-position: center;
                    z-index: 0;
                    animation: slowZoom 20s infinite alternate linear;
                }

                .bg-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    /* This creates the dark gradient over the image */
                    background: radial-gradient(circle, rgba(2, 6, 23, 0.7) 0%, rgba(2, 6, 23, 0.95) 100%);
                    z-index: 1;
                }

                @keyframes slowZoom {
                    from { transform: scale(1); }
                    to { transform: scale(1.1); }
                }

                .glass-card {
                    background: rgba(15, 23, 42, 0.75);
                    backdrop-filter: blur(15px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 50px 40px;
                    border-radius: 30px;
                    width: 420px;
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
                    color: white;
                    z-index: 2;
                    text-align: center;
                }

                .brand-logo {
                    font-size: 2.8rem;
                    background: linear-gradient(to right, #60a5fa, #a78bfa);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-weight: 800;
                    margin-bottom: 10px;
                }

                .form-input {
                    background: rgba(0, 0, 0, 0.4) !important;
                    border: 1px solid rgba(255, 255, 255, 0.1) !important;
                    color: #f8fafc !important;
                    padding: 14px 18px !important;
                    border-radius: 12px !important;
                    margin-bottom: 20px;
                }

                .btn-login {
                    background: linear-gradient(135deg, #2563eb, #7c3aed);
                    border: none;
                    font-weight: 700;
                    padding: 15px;
                    border-radius: 12px;
                    transition: all 0.3s ease;
                }

                .btn-login:hover {
                    transform: scale(1.02);
                    box-shadow: 0 0 20px rgba(37, 99, 235, 0.5);
                }

                .input-label {
                    color: #cbd5e1;
                    font-size: 0.8rem;
                    display: block;
                    text-align: left;
                    margin-bottom: 5px;
                    font-weight: 500;
                }
            `}</style>

            <div className="glass-card">
                <div className="brand-logo">UniAdmin</div>
                <p className="text-muted mb-4">University Attendance Portal</p>
                
                <form onSubmit={handleLogin}>
                    <label className="input-label">Email Address</label>
                    <input 
                        type="email" 
                        className="form-control form-input" 
                        placeholder="admin@university.com"
                        onChange={(e) => setCredentials({...credentials, email: e.target.value})} 
                        required 
                    />
                    
                    <label className="input-label">Password</label>
                    <input 
                        type="password" 
                        className="form-control form-input" 
                        placeholder="••••••••"
                        onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
                        required 
                    />

                    <button type="submit" className="btn btn-primary w-100 btn-login mt-3">
                        LOGIN TO SYSTEM
                    </button>
                    
                    <div className="mt-4 small text-muted">
                        © 2026 Secured Attendance System
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;