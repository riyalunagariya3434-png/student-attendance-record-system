import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
// 1. Import your background image
import bgLogin from '../assets/bg-login.jpg'; 

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        rollNo: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            if (res.status === 201) {
                alert("Account created successfully!");
                navigate(`/login/${formData.role}`);
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || "Connection failed. Is the server running?";
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const themeColor = formData.role === 'teacher' ? '#be123c' : '#f59e0b';

    return (
        <div className="register-screen">
            {/* 2. Animated Background Layer */}
            <div 
                className="register-bg-animated" 
                style={{ backgroundImage: `url(${bgLogin})` }}
            ></div>
            <div className="register-overlay"></div>

            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                {/* 3. Glassmorphism Card with FadeIn animation */}
                <div className="card register-glass-card shadow-lg border-0 rounded-4 overflow-hidden animate__animated animate__zoomIn" style={{ maxWidth: '480px', width: '100%' }}>
                    <div className="p-4 text-white text-center" style={{ backgroundColor: '#1e293b' }}>
                        <h3 className="fw-bold mb-0">Create <span style={{ color: themeColor }}>Account</span></h3>
                        <p className="small opacity-75">Join the University Attendance System</p>
                    </div>
                    
                    <div className="card-body p-4">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-secondary text-uppercase">Full Name</label>
                                <input type="text" name="name" className="form-control register-input" placeholder="Enter Your Name:" onChange={handleChange} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label small fw-bold text-secondary text-uppercase">Email Address</label>
                                <input type="email" name="email" className="form-control register-input" placeholder="Enter Your Email:" onChange={handleChange} required />
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label small fw-bold text-secondary text-uppercase">I am a...</label>
                                    <select name="role" className="form-select register-input" onChange={handleChange} value={formData.role}>
                                        <option value="student">Student</option>
                                        <option value="teacher">Teacher</option>
                                    </select>
                                </div>

                                {formData.role === 'student' && (
                                    <div className="col-md-6 mb-3 animate__animated animate__flipInX">
                                        <label className="form-label small fw-bold text-secondary text-uppercase">Roll No</label>
                                        <input type="number" name="rollNo" className="form-control register-input" placeholder="Enter Rollno:" onChange={handleChange} required />
                                    </div>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className="form-label small fw-bold text-secondary text-uppercase">Password</label>
                                <input type="password" name="password" className="form-control register-input" placeholder="••••••••" onChange={handleChange} required />
                            </div>

                            <button 
                                type="submit" 
                                className="btn w-100 text-white fw-bold py-3 register-btn shadow" 
                                style={{ backgroundColor: themeColor, border: 'none' }}
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                ) : 'CREATE ACCOUNT'}
                            </button>
                        </form>
                        
                        <div className="text-center mt-4">
                            <p className="small text-muted mb-0">
                                Already have an account? 
                                <Link to={`/login/${formData.role}`} className="ms-2 fw-bold text-decoration-none" style={{ color: themeColor }}>Sign In</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .register-screen {
                    position: relative;
                    width: 100%;
                    min-height: 100vh;
                    overflow-x: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .register-bg-animated {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-size: cover;
                    background-position: center;
                    z-index: -2;
                    animation: registerZoom 25s infinite alternate ease-in-out;
                }

                .register-overlay {
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background: linear-gradient(135deg, rgba(30, 41, 59, 0.7), rgba(15, 23, 42, 0.5));
                    z-index: -1;
                }

                @keyframes registerZoom {
                    from { transform: scale(1); }
                    to { transform: scale(1.15); }
                }

                .register-glass-card {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }

                .register-input {
                    background: rgba(248, 249, 250, 0.7) !important;
                    border: 1px solid #e2e8f0 !important;
                    border-radius: 10px !important;
                    padding: 10px 15px;
                    transition: all 0.3s ease;
                }

                .register-input:focus {
                    background: #fff !important;
                    box-shadow: 0 0 0 3px rgba(0,0,0,0.05) !important;
                    transform: translateY(-1px);
                }

                .register-btn {
                    border-radius: 10px;
                    transition: all 0.3s ease;
                }

                .register-btn:hover:not(:disabled) {
                    filter: brightness(1.1);
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px rgba(0,0,0,0.15) !important;
                }
            `}</style>
        </div>
    );
};

export default Register;