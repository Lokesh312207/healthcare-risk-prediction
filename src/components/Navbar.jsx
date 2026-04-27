import { useState } from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT: LOGO */}
      <div className="navbar-left">
        <div className="logo-icon-container">
          <FaShieldAlt className="logo-icon" />
        </div>
        <span className="navbar-logo">Predictive Health</span>
      </div>

      {/* RIGHT: ACTIONS */}
      <div className="navbar-right">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/predict" className="nav-link">Analyze Risk</Link>
        <Link to="/about" className="nav-link">About Us</Link>
      </div>

      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: white;
          max-width: 1200px;
          margin: 0 auto;
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon-container {
          background: #eff6ff;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-icon {
          color: #1e3a8a; /* Dark Blue */
          font-size: 18px;
        }

        .navbar-logo {
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          color: #0f172a;
          font-size: 1.1rem;
          letter-spacing: -0.02em;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-link {
          font-weight: 600;
          color: #475569;
          font-size: 0.95rem;
          text-decoration: none;
        }

        .demo-btn {
          background: #1e3a8a;
          color: white;
          padding: 8px 20px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.9rem;
          border: none;
          cursor: pointer;
          transition: background 0.2s;
        }

        .demo-btn:hover {
          background: #172554;
        }

        @media (max-width: 600px) {
          .navbar {
            padding: 1rem;
          }
        }
      `}</style>
    </nav>
  );
}
