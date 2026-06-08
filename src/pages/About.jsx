import React from "react";

import { motion } from "framer-motion";

import {

  FaDatabase,
  FaBrain,
  FaServer,
  FaReact,
  FaHeartbeat

} from "react-icons/fa";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import "../styles/about.css";

function About({

  theme,
  setTheme

}) {

  const containerVariants = {

    hidden: {
      opacity: 0
    },

    visible: {

      opacity: 1,

      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {

    hidden: {
      opacity: 0,
      y: 20
    },

    visible: {
      opacity: 1,
      y: 0
    }
  };

  return (

    <>

      {/* NAVBAR */}

      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      {/* ABOUT PAGE */}

      <div className="about-container">

        {/* HEADER */}

        <motion.div

          className="about-header"

          initial={{
            opacity: 0,
            y: 30
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            duration: 0.8
          }}
        >

          <div className="pill-badge">

            Our Vision

          </div>

          <h1 className="about-title">

            Empowering Early Detection

          </h1>

          <p className="about-subtitle">

            Bridging the gap between advanced
            machine learning and accessible
            healthcare to save lives through
            preventative analysis.

          </p>

        </motion.div>

        {/* MISSION */}

        <motion.div

          className="mission-section"

          initial={{
            opacity: 0,
            scale: 0.95
          }}

          whileInView={{
            opacity: 1,
            scale: 1
          }}

          viewport={{
            once: true
          }}

          transition={{
            duration: 0.6
          }}
        >

          <div className="mission-icon">

            <FaHeartbeat />

          </div>

          <div className="mission-text">

            <h2>
              Why We Built This
            </h2>

            <p>

              Diabetes is often called a
              silent killer because symptoms
              can go unnoticed for years.

              Our mission is to democratize
              healthcare analysis using AI
              and machine learning technology.

            </p>

          </div>

        </motion.div>

        {/* TECH STACK */}

        <motion.div

          className="tech-section"

          variants={containerVariants}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            margin: "-50px"
          }}
        >

          <h2 className="section-label">

            Powered By Modern Tech

          </h2>

          <div className="tech-grid">

            {/* CARD 1 */}

            <motion.div

              className="tech-card"

              variants={itemVariants}
            >

              <FaReact
                className="tech-icon react"
              />

              <div className="tech-name">
                React.js
              </div>

              <div className="tech-desc">

                Fast frontend for smooth UI.

              </div>

            </motion.div>

            {/* CARD 2 */}

            <motion.div

              className="tech-card"

              variants={itemVariants}
            >

              <FaServer
                className="tech-icon flask"
              />

              <div className="tech-name">
                Flask API
              </div>

              <div className="tech-desc">

                Powerful Python backend.

              </div>

            </motion.div>

            {/* CARD 3 */}

            <motion.div

              className="tech-card"

              variants={itemVariants}
            >

              <FaBrain
                className="tech-icon brain"
              />

              <div className="tech-name">
                Machine Learning
              </div>

              <div className="tech-desc">

                AI-powered disease prediction.

              </div>

            </motion.div>

            {/* CARD 4 */}

            <motion.div

              className="tech-card"

              variants={itemVariants}
            >

              <FaDatabase
                className="tech-icon db"
              />

              <div className="tech-name">
                Healthcare Data
              </div>

              <div className="tech-desc">

                Trained with medical datasets.

              </div>

            </motion.div>

          </div>

        </motion.div>

        {/* CTA */}

        <motion.div

          className="team-section"

          initial={{
            opacity: 0
          }}

          whileInView={{
            opacity: 1
          }}

          transition={{
            duration: 0.8
          }}
        >

          <h2>

            Ready to check your health?

          </h2>

          <p>

            It takes less than a minute.

          </p>

          <Link

            to="/predict"

            className="team-btn"
          >

            Start Analysis Now

          </Link>

        </motion.div>

      </div>

    </>
  );
}

export default About;