import { motion } from "framer-motion";

export default function StatsCard({ title, value }) {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>{value}</h2>
      <p>{title}</p>
    </motion.div>
  );
}
