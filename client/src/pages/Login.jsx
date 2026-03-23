import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import bgLogin from '../assets/bg-login2.jpg'; 
import '../assets/custom.css';

const Login = ({ onLogin }) => {
    const { role } = useParams(); 
    const navigate = useNavigate();
    
    // બદલાવ: email ની જગ્યાએ rollNo સ્ટેટ ઉમેર્યું
    const [credentials, setCredentials] = useState({ rollNo: '', email: '', password: '' });
    const [captchaInput, setCaptchaInput] = useState('');
    const [generatedCaptcha, setGeneratedCaptcha] = useState('');
    const [error, setError] = useState('');

    const themeColor = role === 'teacher' ? '#be123c' : '#f59e0b';

    const generateCaptcha = () => {
        const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
        let result = '';
        for (let i = 0; i < 6; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        setGeneratedCaptcha(result);
    };

    useEffect(() => {
        generateCaptcha();
    }, []);

   // ... બાકીનો કોડ સેમ ...

const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (captchaInput !== generatedCaptcha) {
        setError('Invalid CAPTCHA!');
        generateCaptcha();
        return;
    }

    const { email, password, rollNo } = credentials;

    if (role === 'teacher') {
        if (email === 'teacher@university.com' && password === 'teacher123') {
            onLogin({ name: 'Dr. Smith', email, role: 'teacher' });
            navigate('/teacher/dashboard');
        } else {
            setError('Invalid Teacher credentials!');
        }
    } 
    else if (role === 'student') {
        if (rollNo && password === 'student123') {
            // MarkAttendance જેવું જ Name Logic અહીં ઉમેર્યું છે
            const firstNames = ["Aarav", "Ishani", "Vihaan", "Aditi", "Arjun", "Saanvi", "Rohan", "Ananya"];
            const lastNames = ["Sharma", "Verma", "Gupta", "Patel", "Singh", "Reddy", "Mistra", "Kumar"];
            
            const rollInt = parseInt(rollNo);
            const index = (rollInt - 101) % 8; // 101 થી શરૂ થાય છે એટલે
            const generatedName = (rollInt >= 101 && rollInt <= 150) 
                ? `${firstNames[index]} ${lastNames[index]}` 
                : `Student ${rollInt}`;

            onLogin({ 
                name: generatedName, // હવે સાચું નામ જશે
                role: 'student', 
                rollNo: rollInt 
            });
            navigate('/student/dashboard');
        } else {
            setError('Invalid Roll Number or Password!');
        }
    }
};



    return (
        <div className="login-page-wrapper">
            <div className="login-animated-bg" style={{ backgroundImage: `url(${bgLogin})` }}></div>
            <div className="login-overlay"></div>

            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="card login-glass-card p-4 p-md-5 border-0 shadow-lg animate__animated animate__fadeInUp">
                    
                    <div className="text-center mb-4">
                        <div className="login-icon-circle mb-3 mx-auto">
                            <span className="display-5">{role === 'teacher' ? '🧑‍🏫' : '🎓'}</span>
                        </div>
                        <h2 className="fw-bold text-dark">
                            {role?.toUpperCase()} <span style={{ color: themeColor }}>LOGIN</span>
                        </h2>
                        {error && <div className="alert alert-danger py-2 small">{error}</div>}
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* જો રોલ ટીચર હોય તો ઇમેઇલ બતાવવો, નહિતર રોલ નંબર */}
                        {role === 'teacher' ? (
                            <div className="form-floating mb-3">
                                <input 
                                    type="email" 
                                    className="form-control custom-input" 
                                    id="emailInput" 
                                    placeholder="Email"
                                    required
                                    value={credentials.email}
                                    onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                                />
                                <label htmlFor="emailInput">Email Address</label>
                            </div>
                        ) : (
                            <div className="form-floating mb-3">
                                <input 
                                    type="number" 
                                    className="form-control custom-input" 
                                    id="rollInput" 
                                    placeholder="Roll Number"
                                    required
                                    value={credentials.rollNo}
                                    onChange={(e) => setCredentials({...credentials, rollNo: e.target.value})}
                                />
                                <label htmlFor="rollInput">University Roll Number</label>
                            </div>
                        )}

                        <div className="form-floating mb-3">
                            <input 
                                type="password" 
                                className="form-control custom-input" 
                                id="passInput" 
                                placeholder="Password"
                                required
                                value={credentials.password}
                                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                            />
                            <label htmlFor="passInput">Password</label>
                        </div>

                        <div className="row g-2 mb-4">
                            <div className="col-5">
                                <div className="captcha-box d-flex align-items-center justify-content-center h-100 rounded bg-light border fw-bold fs-5 text-dark" 
                                     style={{ 
                                         letterSpacing: '3px', 
                                         userSelect: 'none', 
                                         backgroundImage: 'linear-gradient(45deg, #eee 25%, transparent 25%, transparent 75%, #eee 75%, #eee), linear-gradient(45deg, #eee 25%, white 25%, white 75%, #eee 75%, #eee)',
                                         backgroundSize: '10px 10px',
                                         fontFamily: 'serif',
                                         textDecoration: 'line-through'
                                     }}>
                                    {generatedCaptcha}
                                </div>
                            </div>
                            <div className="col-7">
                                <div className="form-floating">
                                    <input 
                                        type="text" 
                                        className="form-control custom-input" 
                                        id="captchaInput" 
                                        placeholder="CAPTCHA"
                                        required
                                        value={captchaInput}
                                        onChange={(e) => setCaptchaInput(e.target.value)}
                                    />
                                    <label htmlFor="captchaInput">Type the code</label>
                                </div>
                            </div>
                            <div className="col-12 text-end">
                                <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={generateCaptcha} style={{ color: themeColor }}>
                                    🔄 Refresh code
                                </button>
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="btn btn-lg w-100 login-submit-btn text-white fw-bold shadow" 
                            style={{ backgroundColor: themeColor, border: 'none' }}
                        >
                            SIGN IN
                        </button>
                    </form>

                    <div className="text-center mt-4 pt-3 border-top">
                        <p className="text-muted small">
                            New user? 
                            <Link to="/register" className="ms-2 fw-bold text-decoration-none" style={{ color: themeColor }}>
                                Create an account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;