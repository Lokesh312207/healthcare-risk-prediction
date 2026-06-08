import React from "react";

import {
  FaHeartbeat,
  FaChartLine,
  FaUserMd
} from "react-icons/fa";

import {
  useNavigate
} from "react-router-dom";

import Navbar from "../components/Navbar";

import "../styles/home.css";

function Home({

  theme,
  setTheme

}) {

  const navigate = useNavigate();

  return (

    <>

      {/* NAVBAR */}

      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      {/* HERO */}

      <section className="hero">

        <div className="overlay"></div>

        <div className="hero-content">

          <h1>
            AI Healthcare Risk Prediction
          </h1>

          <p>
            Predict diseases early using machine learning
          </p>

          <button

            className="btn"

            onClick={() =>
              navigate("/predict")
            }

          >

            Get Started

          </button>

        </div>

      </section>

      {/* FEATURES */}

      <section
        className="features"
        id="about"
      >

        <h2>
          Why Choose Our System?
        </h2>

        <div className="feature-grid">

          {/* CARD 1 */}

          <div className="card">

            <FaHeartbeat className="icon" />

            <h3>
              Fast Prediction
            </h3>

            <p>
              Instant AI-based health prediction results.
            </p>

          </div>

          {/* CARD 2 */}

          <div className="card">

            <FaChartLine className="icon" />

            <h3>
              Accurate Analysis
            </h3>

            <p>
              Trained on real healthcare datasets.
            </p>

          </div>

          {/* CARD 3 */}

          <div className="card">

            <FaUserMd className="icon" />

            <h3>
              User Friendly
            </h3>

            <p>
              Simple and modern healthcare dashboard UI.
            </p>

          </div>

        </div>

      </section>

      {/* STEPS */}

      <section className="steps">

        <h2>
          How It Works
        </h2>

        <div className="step-grid">

          <div>
            1️⃣ Enter Details
          </div>

          <div>
            2️⃣ Predict Disease Risk
          </div>

          <div>
            3️⃣ View Analytics Dashboard
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <p>
          © 2026 AI Healthcare Prediction System
        </p>

      </footer>

    </>
  );
}

export default Home;