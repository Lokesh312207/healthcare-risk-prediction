import { motion } from "framer-motion";
import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";

export default function ResultCard({ result, probability }) {
  if (!result) return null;

  const isHighRisk = result.toLowerCase().includes("high") || result.toLowerCase().includes("yes") || result === "1";

  // Theme configuration based on risk
  const theme = isHighRisk ? {
    color: "#ef4444",
    bg: "#fef2f2",
    icon: <FaExclamationTriangle />,
    title: "High Risk Detected",
    desc: "Your health profile indicates a potential risk. We recommend consulting a healthcare provider."
  } : {
    color: "#10b981",
    bg: "#ecfdf5",
    icon: <FaCheckCircle />,
    title: "Low Risk Profile",
    desc: "Great! Your health indicators suggest a low risk of diabetes."
  };

  return (
    <motion.div
      className="result-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", duration: 0.6 }}
    >
      <div className="result-icon" style={{ backgroundColor: theme.bg, color: theme.color }}>
        {theme.icon}
      </div>

      <h2 className="result-title" style={{ color: theme.color }}>{theme.title}</h2>
      <p className="result-desc">{theme.desc}</p>

      <div className="probability-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 600 }}>
          <span>Risk Probability</span>
          <span>{probability}%</span>
        </div>
        <div className="probability-container">
          <motion.div
            className="probability-bar"
            initial={{ width: 0 }}
            animate={{ width: `${probability}%` }}
            style={{
              backgroundColor: theme.color,
              background: `linear-gradient(90deg, ${theme.color} 0%, ${isHighRisk ? '#b91c1c' : '#059669'} 100%)`
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
    <motion.div
  className="cards"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  {["Early Detection", "ML Analysis", "Fast Results", "User Friendly"].map((item, index) => (
    <motion.div
      key={index}
      className="card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
    >
      {item}
    </motion.div>
  ))}
    </motion.div>