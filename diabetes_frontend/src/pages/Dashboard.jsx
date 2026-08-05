import React, {
  useState
} from "react";

import {
  useLocation,
  useNavigate
} from "react-router-dom";

import {
  FaHeartbeat,
  FaExclamationTriangle,
  FaShieldAlt,
  FaChartLine,
  FaUserMd,
  FaArrowLeft
} from "react-icons/fa";

import { motion } from "framer-motion";

import Sidebar from "../components/Sidebar";
import RiskChart from "../components/RiskChart";
import PredictionHistory from "../components/PredictionHistory";
import AnalyticsCharts from "../components/AnalyticsCharts";
import HealthScore from "../components/HealthScore";
import Recommendations from "../components/Recommendations";
import SettingsPanel from "../components/SettingsPanel";
import PDFReport from "../components/PDFReport";
import DoctorAppointment from "../components/DoctorAppointment";
import AIChatbot from "../components/AIChatbot";
import Navbar from "../components/Navbar";
import EmailReport from "../components/EmailReport";
import "../styles/dashboard.css";
import ReportHistory from "../components/ReportHistory";

import PredictionTrendChart from "../components/PredictionTrendChart";

function Dashboard({
  theme,
  setTheme
}) {

  const location = useLocation();

  const navigate = useNavigate();

  /* RESULT */

  const result =
    location.state ||
    JSON.parse(
      localStorage.getItem(
        "latestPrediction"
      )
    );
  
  const predictionHistory =
  JSON.parse(
    localStorage.getItem(
      "predictionHistory"
    )
  ) || [];

  const totalPredictions =
  predictionHistory.length;

const highRiskCount =
  predictionHistory.filter(
    item =>
      item.probability >= 50
  ).length;

const lowRiskCount =
  predictionHistory.filter(
    item =>
      item.probability < 50
  ).length;

const validPredictions =
  predictionHistory.filter(
    item =>
      item.probability !== undefined &&
      item.probability !== null &&
      !isNaN(item.probability)
  );

const averageRisk =
  validPredictions.length > 0
    ? (
        validPredictions.reduce(
          (sum, item) =>
            sum + Number(item.probability),
          0
        ) / validPredictions.length
      ).toFixed(2)
    : 0;
  /* SIDEBAR */

  const [activeTab,setActiveTab] =
    useState("dashboard");

  /* PROBABILITY */

  const probability =
    Number(
      result?.probability || 0
    );

  /* HIGH RISK */

  const isHigh =
    probability >= 50;

  /* EMPTY */

  if(!result){

    return(

      <div className="dashboard-layout">

        <Navbar
          theme={theme}
          setTheme={setTheme}
        />

        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="dashboard-page">

          <div className="empty-dashboard">

            <h2>
              No Prediction Found
            </h2>

            <p>
              Please complete prediction first.
            </p>

            <button
              className="back-btn"
              onClick={()=>
                navigate("/predict")
              }
            >

              Go To Predict

            </button>

          </div>

        </div>

      </div>
    );
  }

  return(

    <div className="dashboard-layout">

      {/* NAVBAR */}

      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      {/* SIDEBAR */}

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* PAGE */}

      <div className="dashboard-page">

        <div
          className="dashboard-container"
          id="dashboard-report"
        >

          {/* HISTORY */}

          {
            activeTab === "history"
            &&
            <PredictionHistory />
          }

          {/* ANALYTICS */}

          {
            activeTab === "analytics"
            &&
            <AnalyticsCharts
              probability={probability}
            />
          }

          {/* SETTINGS */}

          {
            activeTab === "settings"
            &&
            <SettingsPanel
              theme={theme}
              setTheme={setTheme}
            />
          }

          {/* DOCTOR */}

          {
            activeTab === "doctor"
            &&
            <DoctorAppointment />
          }

          {/* CHATBOT */}

          {
            activeTab === "chatbot"
            &&
            <AIChatbot />
          }

          {/* MAIN DASHBOARD */}

          {
            activeTab === "dashboard"
            &&
            <>

              {/* TOP */}

              <motion.div

                className="dashboard-top"

                initial={{
                  opacity:0,
                  y:-40
                }}

                animate={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  duration:0.5
                }}

              >

                <div>

                  <h1>
                    AI Healthcare Dashboard
                  </h1>

                  <p>
                    Machine Learning Based
                    Health Analysis
                  </p>

                </div>
                  <div className="dashboard-actions">

                    <PDFReport />

                    <EmailReport />

                    <button
                      className="action-btn"
                      onClick={() => navigate("/predict")}
                    >
                      ← New Prediction
                    </button>

                </div>


              </motion.div>
              <div className="analytics-summary">

                  <div className="summary-card">

                    <h3>
                      Total Predictions
                    </h3>

                    <p>
                      {totalPredictions}
                    </p>

                  </div>

                  <div className="summary-card">

                    <h3>
                      High Risk
                    </h3>

                    <p>
                      {highRiskCount}
                    </p>

                  </div>

                  <div className="summary-card">

                    <h3>
                      Low Risk
                    </h3>

                    <p>
                      {lowRiskCount}
                    </p>

                  </div>

                  <div className="summary-card">

                    <h3>
                      Average Risk
                    </h3>

                    <p>
                      {averageRisk}%
                    </p>

                  </div>

                </div>

              {/* GRID */}

              <div className="dashboard-grid">

                {/* STATUS */}

                <motion.div

                  className="dashboard-card"

                  whileHover={{
                    y:-8
                  }}

                >

                  <FaHeartbeat
                    className="card-icon blue"
                  />

                  <h3>
                    Health Status
                  </h3>

                  <p
                    className={
                      isHigh
                      ? "danger"
                      : "safe"
                    }
                  >

                    {
                      isHigh
                      ? "High Risk"
                      : "Low Risk"
                    }

                  </p>

                </motion.div>

                {/* RISK */}

                <motion.div

                  className="dashboard-card"

                  whileHover={{
                    y:-8
                  }}

                >

                  <FaExclamationTriangle
                    className="card-icon orange"
                  />

                  <h3>
                    Risk Probability
                  </h3>

                  <p>

                    {probability.toFixed(2)}%

                  </p>

                </motion.div>

                {/* CONDITION */}

                <motion.div

                  className="dashboard-card"

                  whileHover={{
                    y:-8
                  }}

                >

                  <FaShieldAlt
                    className="card-icon green"
                  />

                  <h3>
                    Condition
                  </h3>

                  <p>

                    {
                      isHigh
                      ? "Critical"
                      : "Stable"
                    }

                  </p>

                </motion.div>

                {/* ACCURACY */}

                <motion.div

                  className="dashboard-card"

                  whileHover={{
                    y:-8
                  }}

                >

                  <FaChartLine
                    className="card-icon purple"
                  />

                  <h3>
                    AI Accuracy
                  </h3>

                  <p>
                    95.8%
                  </p>

                </motion.div>

              </div>

              {/* CHART */}

              <div className="chart-section">

                <div className="chart-card">

                  <h2>
                    Risk Analytics
                  </h2>

                  <RiskChart
                    probability={probability}
                  />

                </div>

              </div>

              {/* HEALTH SCORE */}

              <HealthScore
                probability={probability}
              />

              {/* RECOMMENDATIONS */}

              <Recommendations
                status={status}
              />
              
            <PredictionTrendChart />

            <ReportHistory />

            {/* PREDICTION HISTORY */}

            <div className="history-section">
                <h2>
                  Prediction History
                </h2>

                <table className="history-table">

                  <thead>

                    <tr>

                      <th>Date</th>

                      <th>Risk Level</th>

                      <th>Probability</th>

                    </tr>

                  </thead>

                  <tbody>

                    {predictionHistory.length > 0 ? (

                      predictionHistory.map(
                        (item,index) => (

                          <tr key={item.id || index}>

                            <td>
                              {item.date}
                            </td>

                            <td>
                              {item.status}
                            </td>

                            <td>
                              {item.probability}%
                            </td>

                          </tr>

                        )
                      )

                    ) : (

                      <tr>

                        <td colSpan="3">

                          No History Found

                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>


              {/* PATIENT MANAGEMENT */}

              <div className="patient-management">

                <div className="section-header">

                  <FaUserMd className="section-icon" />

                  <h2>
                    Patient Management
                  </h2>

                </div>

                <div className="patient-table">

                  <table>

                    <thead>

                      <tr>

                        <th>ID</th>

                        <th>Status</th>

                      </tr>

                    </thead>

                    <tbody>

                      <tr>

                        <td>#1</td>

                        <td>

                          <span className="risk-badge low">

                            Low Risk

                          </span>

                        </td>

                      </tr>

                      <tr>

                        <td>#2</td>

                        <td>

                          <span className="risk-badge low">

                            Low Risk

                          </span>

                        </td>

                      </tr>

                      <tr>

                        <td>#3</td>

                        <td>

                          <span className="risk-badge low">

                            Low Risk

                          </span>

                        </td>

                      </tr>

                    </tbody>

                  </table>

                </div>

              </div>

              {/* INSIGHTS */}

              <div className="insight-section">

                <div className="insight-card">

                  <FaUserMd
                    className="doctor-icon"
                  />

                  <div>

                    <h2>
                      AI Health Insights
                    </h2>

                    <p>

                      {
                        isHigh

                        ?

                        "High health risk detected. Regular exercise, healthy food, and doctor consultation are strongly recommended."

                        :

                        "Your health condition appears stable. Continue maintaining a healthy lifestyle."
                      }

                    </p>

                  </div>

                </div>

              </div>

            </>
          }

        </div>

      </div>

    </div>
  );
}

export default Dashboard;