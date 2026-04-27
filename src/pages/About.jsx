import { motion } from "framer-motion";
import "../styles/about.css";
import { FaDatabase, FaBrain, FaServer, FaReact, FaHeartbeat } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="about-container">

      {/* HEADER */}
      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="pill-badge" style={{ margin: '0 auto 1rem', color: '#1e3a8a', background: '#eff6ff', border: 'none' }}>
          Our Vision
        </div>
        <h1 className="about-title">Empowering Early Detection</h1>
        <p className="about-subtitle">
          Bridging the gap between advanced machine learning and accessible healthcare
          to save lives through preventative analysis.
        </p>
      </motion.div>

      {/* MISSION SECTION */}
      <motion.div
        className="mission-section"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mission-icon">
          <FaHeartbeat />
        </div>
        <div className="mission-text">
          <h2>Why We Built This</h2>
          <p>
            Diabetes is often called a "silent killer" because symptoms can go unnoticed for years.
            Our mission is to democratize health data analysis, allowing anyone to assess their
            risk profile instantly using clinical-grade algorithms, without the need for immediate,
            expensive testing.
          </p>
        </div>
      </motion.div>

      {/* TECH STACK GRID */}
      <motion.div
        className="tech-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <h2 className="section-label">Powered By Modern Tech</h2>
        <div className="tech-grid">

          <motion.div className="tech-card" variants={itemVariants}>
            <FaReact className="tech-icon" style={{ color: "#61DAFB" }} />
            <div className="tech-name">React.js</div>
            <div className="tech-desc">Fast, responsive frontend for seamless user experience.</div>
          </motion.div>

          <motion.div className="tech-card" variants={itemVariants}>
            <FaServer className="tech-icon" style={{ color: "#000000" }} />
            <div className="tech-name">Flask API</div>
            <div className="tech-desc">Robust Python backend processing real-time requests.</div>
          </motion.div>

          <motion.div className="tech-card" variants={itemVariants}>
            <FaBrain className="tech-icon" style={{ color: "#F7931E" }} />
            <div className="tech-name">Scikit-Learn</div>
            <div className="tech-desc">Logistic Regression model trained on 10,000+ records.</div>
          </motion.div>

          <motion.div className="tech-card" variants={itemVariants}>
            <FaDatabase className="tech-icon" style={{ color: "#336791" }} />
            <div className="tech-name">Health Data</div>
            <div className="tech-desc">Validated against comprehensive health indicators.</div>
          </motion.div>

        </div>
      </motion.div>

      {/* TEAM / CTA */}
      <motion.div
        className="team-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Ready to check your health?</h2>
        <p>It takes less than a minute to get your AI assessment.</p>
        <Link to="/predict" className="team-btn">Start Analysis Now</Link>
      </motion.div>

    </div>
  );
}
