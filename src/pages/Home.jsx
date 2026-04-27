import { motion } from "framer-motion";
import "../styles/home.css";
import { Link } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import {
  FaHeartbeat,
  FaShieldAlt,
  FaPlusSquare,
  FaCheckCircle
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="container">

      {/* ===== HERO CARD WRAPPER ===== */}
      <div className="hero-wrapper">
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="pill-badge">
            <FaHeartbeat /> Next-Gen AI Analysis
          </div>

          {/* Title */}
          <h1>Predicting Tomorrow's Health, <br /> Today.</h1>

          {/* Subtext */}
          <p>
            Leverage advanced AI to detect disease risks before symptoms appear.
            Professional-grade analytics at your fingertips.
          </p>

          {/* Buttons */}
          <div className="hero-actions">
            <Link to="/predict">
              <button className="btn-primary">Get Started Now</button>
            </Link>
            <Link to="/about">
              <button className="btn-glass">Learn More</button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ===== STATS CARDS ===== */}
      <motion.section
        className="stats-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {/* Card 1: Clinics */}
        <div className="stat-card">
          <div className="stat-header">
            <FaPlusSquare /> Clinics Trusted
          </div>
          <div className="stat-value-row">
            <span className="stat-value">500+</span>
            <span className="growth-badge">+12% MoM</span>
          </div>
        </div>

        {/* Card 2: Security */}
        <div className="stat-card">
          <div className="stat-header">
            <FaShieldAlt /> Data Security
          </div>
          <div className="stat-value-row">
            <span className="stat-value">HIPAA</span>
            <span className="secure-badge">100% Secure</span>
          </div>
        </div>
      </motion.section>

      {/* ===== BOTTOM NAV (Key Features) ===== */}
      <BottomNav />

    </div>
  );
}

