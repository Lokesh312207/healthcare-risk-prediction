import { FaHome, FaChartBar, FaUserInjured, FaCog } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

export default function BottomNav() {
    const location = useLocation();
    const activePath = location.pathname;

    const navItems = [
        { icon: <FaHome />, label: "Home", path: "/" },
        { icon: <FaChartBar />, label: "Analysis", path: "/predict" },
        { icon: <FaUserInjured />, label: "Patients", path: "/patients" }, // Placeholder
        { icon: <FaCog />, label: "Settings", path: "/settings" }, // Placeholder
    ];

    return (
        <div className="bottom-nav-container">
            <div className="bottom-nav-label">Key Features</div>
            <div className="bottom-nav-indicator"></div>

            <div className="bottom-nav">
                {navItems.map((item) => (
                    <Link to={item.path} key={item.label} className={`nav-item ${activePath === item.path ? 'active' : ''}`}>
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </Link>
                ))}
            </div>

            <style>{`
        .bottom-nav-container {
          text-align: center;
          margin-top: 4rem;
          padding-bottom: 2rem;
        }

        .bottom-nav-label {
          font-size: 1.5rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.5rem;
        }
         
         /* Small blue line indicator */
        .bottom-nav-indicator {
          width: 40px;
          height: 4px;
          background: #1e3a8a;
          margin: 0 auto 2rem;
          border-radius: 2px;
        }

        .bottom-nav {
          display: flex;
          justify-content: center;
          gap: 4rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.2s;
          cursor: pointer;
        }

        .nav-item:hover, .nav-item.active {
          color: #1e3a8a;
        }

        .nav-icon {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .nav-label {
          font-size: 0.75rem;
          font-weight: 600;
        }

        @media (max-width: 600px) {
          .bottom-nav {
            gap: 2rem;
          }
        }
      `}</style>
        </div>
    );
}
