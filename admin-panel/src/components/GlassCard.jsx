import React from 'react';

const GlassCard = ({ title, children, className }) => {
    return (
        <div className={`glass-card-base ${className}`}>
            <style>{`
                .glass-card-base {
                    background: rgba(255, 255, 255, 0.03);
                    backdrop-filter: blur(15px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 20px;
                    padding: 25px;
                    margin-bottom: 20px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                }
                .card-title {
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 20px;
                    color: #3b82f6;
                    border-left: 4px solid #3b82f6;
                    padding-left: 15px;
                }
            `}</style>
            
            {title && <div className="card-title">{title}</div>}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;