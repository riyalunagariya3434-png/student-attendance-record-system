import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import bgLogin from '../assets/bg-login2.jpg'; 

const Home = () => {

  // --- આ ફંક્શન FontAwesome ની લિંક ડાયરેક્ટલી એડ કરશે ---
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);

    return () => {
      // પેજ બદલાય ત્યારે લિંક રીમુવ કરવા માટે (Optional)
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="home-container">
      <div 
        className="bg-image-animated" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${bgLogin})` 
        }}
      ></div>

      <div className="content-layer container d-flex flex-column min-vh-100">
        
        {/* Header Section */}
        <div className="text-center mt-5 mb-auto pt-4 floating-element">
          <h1 className="display-4 fw-bold main-title-hover">
            University <span className="accent-text">Attendance</span> System
            <div className="underline-animation"></div>
          </h1>
          <div className="d-flex justify-content-center">
             <p className="lead text-light mt-3 px-4 py-2 glass-pill animate__animated animate__fadeIn">
               Smart Attendance Management System for Next-Gen Universities
             </p>
          </div>
        </div>

        {/* Portal Selection Cards */}
        <div className="row g-5 justify-content-center mb-auto align-items-center">
          
          {/* Faculty Card */}
          <div className="col-12 col-md-6 col-lg-5 d-flex justify-content-center animate__animated animate__zoomIn">
            <div className="card border-0 text-center advanced-portal-card">
              <div className="portal-badge">FACULTY</div>
              <div className="image-wrapper-medium">
                <img src="https://cdn-icons-png.flaticon.com/512/3429/3429433.png" alt="Faculty" className="portal-img-animated" />
              </div>
              <div className="card-body p-4">
                <h3 className="fw-bold mb-3">Academic Portal</h3>
                <p className="text-muted mb-4">Securely manage attendance logs, student records, and class reports.</p>
                <Link to="/login/teacher" className="btn btn-lg w-100 py-3 shadow-sm fw-bold text-white btn-gradient-crimson">
                  ACCESS SYSTEM <i className="fas fa-university ms-2"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Student Card */}
          <div className="col-12 col-md-6 col-lg-5 d-flex justify-content-center animate__animated animate__zoomIn animate__delay-1s">
            <div className="card border-0 text-center advanced-portal-card">
              <div className="portal-badge student-badge">STUDENT</div>
              <div className="image-wrapper-medium">
                <img src="https://cdn-icons-png.flaticon.com/512/2997/2997313.png" alt="Student" className="portal-img-animated" />
              </div>
              <div className="card-body p-4">
                <h3 className="fw-bold mb-3">Student Portal</h3>
                <p className="text-muted mb-4">View real-time attendance status and academic compliance records.</p>
                <Link to="/login/student" className="btn btn-lg w-100 py-3 shadow-sm fw-bold text-white btn-gradient-gold">
                  CHECK STATUS <i className="fas fa-user-graduate ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div> 

        {/* Footer */}
        <footer className="text-center py-4">
          <div className="footer-glass py-2 d-inline-block px-4">
            <span className="dot-active me-2"></span>
            <small className="text-white-50">SYSTEM V2.0.4 | BCA FINAL YEAR PROJECT</small>
            <p className="mb-0 text-white x-small opacity-75 mt-1">© 2026 UniAttend. Managed by University IT Cell.</p>
          </div>
        </footer>
      </div>

      <style>{`
        .home-container {
          position: relative;
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
          font-family: 'Poppins', sans-serif;
        }

        .bg-image-animated {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          z-index: -1; background-size: cover; background-position: center;
          animation: megaZoom 20s infinite alternate ease-in-out;
        }

        @keyframes megaZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }

        .main-title-hover { 
            color: #ffffff; 
            position: relative; 
            display: inline-block; 
            transition: color 0.4s;
            font-size: clamp(2.2rem, 5vw, 3.8rem);
        }
        .accent-text { color: #ff3e6c; }
        .underline-animation {
          position: absolute; width: 0%; height: 4px; bottom: -5px; left: 50%;
          background: #ff3e6c; transition: all 0.4s; transform: translateX(-50%);
        }
        .main-title-hover:hover .underline-animation { width: 100%; }

        .advanced-portal-card {
          background: rgba(255, 255, 255, 0.98);
          border-radius: 25px;
          transition: all 0.5s ease;
          width: 100%;
          max-width: 450px; /* Width Increased */
          box-shadow: 0 15px 35px rgba(0,0,0,0.2);
          overflow: hidden;
          border: 2px solid transparent;
        }

        .advanced-portal-card:hover {
          transform: translateY(-15px);
          border: 2px solid #ff3e6c;
          box-shadow: 0 0 30px rgba(255, 62, 108, 0.4);
        }

        .image-wrapper-medium {
          background: #fdfdfd;
          padding: 30px;
          height: 180px;
          display: flex;
          justify-content: center;
          border-bottom: 1px solid #eee;
        }

        .portal-img-animated {
          height: 100%;
          object-fit: contain;
          transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .advanced-portal-card:hover .portal-img-animated {
          transform: rotateY(360deg) scale(1.1);
        }

        .portal-badge {
          position: absolute; top: 20px; right: 20px;
          font-size: 11px; font-weight: bold; background: #be123c;
          color: white; padding: 5px 15px; border-radius: 50px; z-index: 10;
        }
        .student-badge { background: #d4af37; }

        .btn-gradient-crimson {
          background: linear-gradient(45deg, #800020, #ff3e6c) !important;
          border: none;
          border-radius: 12px;
          transition: 0.4s ease;
        }

        .btn-gradient-gold {
          background: linear-gradient(45deg, #b8860b, #ffd700) !important;
          border: none;
          border-radius: 12px;
          transition: 0.4s ease;
        }

        .btn-gradient-crimson:hover, .btn-gradient-gold:hover {
          filter: brightness(1.2);
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }

        .glass-pill { background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(8px); border-radius: 50px; }
        .dot-active { height: 10px; width: 10px; background: #00ff00; border-radius: 50%; display: inline-block; box-shadow: 0 0 12px #00ff00; }
        
        .floating-element { animation: float 5s infinite ease-in-out; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

        /* --- Scrollbar Styling --- */
::-webkit-scrollbar {
  width: 2px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #ff3e6c, #be123c);
  border-radius: 10px;
}

/* --- Improved Card Styling --- */
.advanced-portal-card {
  /* વ્હાઇટના બદલે Glassmorphism લુક */
  background: rgba(255, 255, 255, 0.12) !important; 
  backdrop-filter: blur(15px); /* પાછળનું બેકગ્રાઉન્ડ બ્લર થશે */
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  border-radius: 25px;
  color: white !important; /* અંદરના ટેક્સ્ટને વ્હાઇટ કરવા માટે */
  transition: all 0.5s ease;
}

/* કાર્ડની અંદરના ટેક્સ્ટ અને પેરેગ્રાફનો કલર એડજસ્ટ કરવો */
.advanced-portal-card h3, 
.advanced-portal-card p {
  color: #ffffff !important;
  text-shadow: 1px 1px 5px rgba(0,0,0,0.2);
}

.advanced-portal-card .text-muted {
  color: rgba(255, 255, 255, 0.8) !important; /* મ્યુટેડ ટેક્સ્ટ થોડો ઓછો વ્હાઇટ */
}

.image-wrapper-medium {
  background: rgba(255, 255, 255, 0.05) !important; /* ઇમેજ સેક્શન પણ ટ્રાન્સપરન્ટ */
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}
      `}</style>
    </div>
  );
};

export default Home;