import React from "react";

import {

  Link,
  useLocation

} from "react-router-dom";

import {

  FaHeartbeat,
  FaSun,
  FaMoon

} from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar({

  theme,
  setTheme

}) {

  const location =
    useLocation();

  /* LOGOUT */

  const handleLogout = ()=>{

    /* CLEAR STORAGE */

    localStorage.removeItem(
      "isLoggedIn"
    );

    localStorage.removeItem(
      "user"
    );

    /* REDIRECT */

    window.location.href = "/";
  };

  return (

    <nav className="navbar">

      {/* LOGO */}

      <div className="logo">

        <FaHeartbeat />

        <h2>
          HealthPredict
        </h2>

      </div>

      {/* RIGHT SECTION */}

      <div className="nav-right-section">

        {/* LINKS */}

        <ul className="nav-links">

          <li>

            <Link

              to="/home"

              className={
                location.pathname === "/home"
                ? "active"
                : ""
              }

            >
              Home
            </Link>

          </li>

          <li>

            <Link

              to="/about"

              className={
                location.pathname === "/about"
                ? "active"
                : ""
              }

            >
              About
            </Link>

          </li>

          <li>

            <Link

              to="/predict"

              className={
                location.pathname === "/predict"
                ? "active"
                : ""
              }

            >
              Predict
            </Link>

          </li>

          <li>

            <Link

              to="/dashboard"

              className={
                location.pathname === "/dashboard"
                ? "active"
                : ""
              }

            >
              Dashboard
            </Link>

          </li>

        </ul>

        {/* LOGOUT */}

        <button

          className="logout-btn"

          onClick={handleLogout}

        >

          Logout

        </button>

        {/* THEME */}

        <button

          className="theme-btn"

          onClick={()=>

            setTheme(

              theme === "dark"
              ? "light"
              : "dark"
            )
          }

        >

          {

            theme === "dark"

            ?

            <FaSun />

            :

            <FaMoon />
          }

        </button>

      </div>

    </nav>
  );
}

export default Navbar;