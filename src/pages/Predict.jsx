import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeartbeat, FaUserMd, FaChartLine } from "react-icons/fa";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import Notification from "../components/Notification";

import "../styles/predict.css";

function Predict({ theme, setTheme }) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    bmi: "",
    bp: "",
    cholesterol: "",
    activity: "",
    age: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bmi: parseFloat(form.bmi),
            bp: parseInt(form.bp),
            cholesterol: parseInt(form.cholesterol),
            activity: parseInt(form.activity),
            age: parseInt(form.age),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Prediction Failed");
        setLoading(false);
        return;
      }

      const newRecord = {
        id: Date.now(),
        status: data.message,
        probability: Number(data.probability),
        bmi: form.bmi,
        bp: form.bp,
        cholesterol: form.cholesterol,
        activity: form.activity,
        age: form.age,
        date: new Date().toLocaleString(),
      };

      const oldHistory =
        JSON.parse(localStorage.getItem("predictionHistory")) || [];

      localStorage.setItem(
        "predictionHistory",
        JSON.stringify([newRecord, ...oldHistory])
      );

      localStorage.setItem(
        "latestPrediction",
        JSON.stringify(newRecord)
      );

      toast.success("Prediction Successful");

      setLoading(false);

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      console.error(error);

      toast.error("Backend Connection Failed");

      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      <Notification />

      <div className="predict-page">
        <motion.div
          className="predict-card"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="predict-header">
            <FaHeartbeat className="top-icon" />

            <h1>AI Health Risk Prediction</h1>

            <p>
              Enter patient health information
              to analyze disease risk using AI.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>BMI</label>

              <input
                type="number"
                step="0.001"
                name="bmi"
                placeholder="Enter BMI"
                value={form.bmi}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>High Blood Pressure</label>

              <select
                name="bp"
                value={form.bp}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="input-group">
              <label>High Cholesterol</label>

              <select
                name="cholesterol"
                value={form.cholesterol}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="input-group">
              <label>Physical Activity</label>

              <select
                name="activity"
                value={form.activity}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="0">No</option>
                <option value="1">Yes</option>
              </select>
            </div>

            <div className="input-group">
              <label>Age</label>

              <input
                type="number"
                name="age"
                placeholder="Enter Age"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit">
              Predict Now
            </button>
          </form>

          <div className="predict-info">
            <div className="info-box">
              <FaUserMd />
              <span>AI Medical Analysis</span>
            </div>

            <div className="info-box">
              <FaChartLine />
              <span>Accurate Prediction</span>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default Predict;