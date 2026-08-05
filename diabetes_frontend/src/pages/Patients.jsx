import { FaUserInjured, FaPlus } from "react-icons/fa";
import { motion } from "framer-motion";
import BottomNav from "../components/BottomNav";

export default function Patients() {
    return (
        <div className="container" style={{ padding: "2rem 1rem", maxWidth: "800px", margin: "0 auto" }}>

            {/* HEADER */}
            <header style={{ marginBottom: "3rem", textAlign: "center" }}>
                <h1 style={{ color: "#1e3a8a", fontSize: "2.5rem", marginBottom: "0.5rem" }}>Patient Records</h1>
                <p style={{ color: "#64748b" }}>Manage and view patient histories.</p>
            </header>

            {/* EMPTY STATE */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                    background: "white",
                    padding: "4rem 2rem",
                    borderRadius: "16px",
                    textAlign: "center",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
                    border: "1px solid #e2e8f0"
                }}
            >
                <div style={{
                    background: "#f1f5f9",
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 2rem",
                    color: "#94a3b8",
                    fontSize: "3rem"
                }}>
                    <FaUserInjured />
                </div>

                <h2 style={{ color: "#0f172a", marginBottom: "1rem" }}>No Patients Found</h2>
                <p style={{ color: "#64748b", maxWidth: "400px", margin: "0 auto 2rem" }}>
                    You haven't added any patient records yet. Start by adding a new patient to track their health predictions.
                </p>

                <button style={{
                    background: "#1e3a8a",
                    color: "white",
                    padding: "12px 24px",
                    borderRadius: "8px",
                    border: "none",
                    fontWeight: "600",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    fontSize: "1rem"
                }}>
                    <FaPlus /> Add New Patient
                </button>
            </motion.div>

            <BottomNav />
        </div>
    );
}
