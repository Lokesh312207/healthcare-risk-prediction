import { FaCog, FaBell, FaLock, FaMoon, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import BottomNav from "../components/BottomNav";

export default function Settings() {
    const settingsGroups = [
        {
            title: "General",
            items: [
                { icon: <FaBell />, label: "Notifications", value: "On" },
                { icon: <FaMoon />, label: "Dark Mode", value: "Off" }
            ]
        },
        {
            title: "Security",
            items: [
                { icon: <FaLock />, label: "Privacy & Data", value: "" },
                { icon: <FaCog />, label: "Account Preferences", value: "" }
            ]
        }
    ];

    return (
        <div className="container" style={{ padding: "2rem 1rem", maxWidth: "600px", margin: "0 auto" }}>

            <header style={{ marginBottom: "2rem" }}>
                <h1 style={{ color: "#1e3a8a", fontSize: "2rem" }}>Settings</h1>
            </header>

            {settingsGroups.map((group, index) => (
                <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{ marginBottom: "2rem" }}
                >
                    <h3 style={{
                        color: "#64748b",
                        fontSize: "0.875rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        marginBottom: "1rem",
                        paddingLeft: "1rem"
                    }}>
                        {group.title}
                    </h3>

                    <div style={{
                        background: "white",
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: "1px solid #e2e8f0"
                    }}>
                        {group.items.map((item, i) => (
                            <div key={item.label} style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "1rem 1.5rem",
                                borderBottom: i !== group.items.length - 1 ? "1px solid #f1f5f9" : "none",
                                cursor: "pointer"
                            }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                    <span style={{ color: "#3b82f6", fontSize: "1.2rem" }}>{item.icon}</span>
                                    <span style={{ fontWeight: "500", color: "#0f172a" }}>{item.label}</span>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#94a3b8" }}>
                                    <span style={{ fontSize: "0.9rem" }}>{item.value}</span>
                                    <FaChevronRight style={{ fontSize: "0.8rem" }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            ))}

            <BottomNav />
        </div>
    );
}
