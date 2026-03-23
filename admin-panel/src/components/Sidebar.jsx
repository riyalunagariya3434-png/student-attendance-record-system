import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { name: 'Dashboard', path: '/', icon: 'fa-gauge' },
        { name: 'Manage Students', path: '/students', icon: 'fa-user-graduate' },
        { name: 'Attendance Records', path: '/attendance', icon: 'fa-clipboard-check' },
    ];

    return (
        <div className="sidebar">
            <style>{`
                .sidebar {
                    width: 260px;
                    height: 100vh;
                    background: rgba(15, 23, 42, 0.9);
                    backdrop-filter: blur(10px);
                    border-right: 1px solid rgba(255, 255, 255, 0.1);
                    position: fixed;
                    padding: 20px;
                }
                .brand {
                    font-size: 1.5rem;
                    font-weight: 800;
                    color: #3b82f6;
                    margin-bottom: 40px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .nav-item {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    padding: 12px 15px;
                    color: #94a3b8;
                    text-decoration: none;
                    border-radius: 12px;
                    transition: 0.3s;
                    margin-bottom: 10px;
                }
                .nav-item:hover, .nav-item.active {
                    background: rgba(59, 130, 246, 0.1);
                    color: #3b82f6;
                }
                .nav-item.active {
                    background: #3b82f6;
                    color: white;
                    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
                }
            `}</style>

            <div className="brand">
                <i className="fa-solid fa-shield-halved"></i>
                <span>UniAdmin</span>
            </div>

            <div className="nav-list">
                {menuItems.map((item) => (
                    <Link 
                        key={item.path} 
                        to={item.path} 
                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <i className={`fa-solid ${item.icon}`}></i>
                        {item.name}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;