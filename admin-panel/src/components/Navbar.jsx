import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ setIsAuthenticated }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        // 1. Clear the Auth flag from LocalStorage
        localStorage.removeItem("adminAuth");
        
        // 2. Update the state to false to trigger redirect
        setIsAuthenticated(false);
        
        // 3. Send user back to login page
        navigate('/login');
    };

    return (
        <nav className="top-navbar">
            <style>{`
                .top-navbar {
                    margin-left: 260px;
                    height: 70px;
                    background: rgba(15, 23, 42, 0.5);
                    backdrop-filter: blur(10px);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 30px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                    position: relative;
                    z-index: 1000;
                }
                .admin-profile-wrapper {
                    position: relative;
                }
                .admin-profile {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                    padding: 5px 10px;
                    border-radius: 8px;
                    transition: background 0.3s;
                }
                .admin-profile:hover {
                    background: rgba(255, 255, 255, 0.05);
                }
                .avatar {
                    width: 35px;
                    height: 35px;
                    background: linear-gradient(135deg, #6366f1, #a855f7);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    color: white;
                }
                .logout-dropdown {
                    position: absolute;
                    top: 55px;
                    right: 0;
                    background: #1e293b;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 12px;
                    width: 150px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.5);
                    overflow: hidden;
                    display: ${showDropdown ? 'block' : 'none'};
                }
                .logout-item {
                    padding: 12px 20px;
                    color: #f8fafc;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    transition: background 0.2s;
                    font-size: 0.9rem;
                }
                .logout-item:hover {
                    background: #ef4444;
                    color: white;
                }
            `}</style>

            <h5 className="m-0 text-muted">Overview Dashboard</h5>

            <div className="admin-profile-wrapper">
                <div 
                    className="admin-profile" 
                    onClick={() => setShowDropdown(!showDropdown)}
                >
                    <div className="avatar">A</div>
                    <span style={{ color: '#f8fafc' }}>Super Admin</span>
                    <i className={`fa-solid fa-chevron-${showDropdown ? 'up' : 'down'} small text-muted`}></i>
                </div>

                {/* The Logout Menu */}
                <div className="logout-dropdown">
                    <div className="logout-item" onClick={handleLogout}>
                        <i className="fa-solid fa-right-from-bracket"></i>
                        Logout
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;