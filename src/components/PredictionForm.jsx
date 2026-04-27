import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeartbeat, FaSpinner, FaExclamationTriangle } from "react-icons/fa";

export default function PredictionForm({ onResult }) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);

  const validateForm = (data) => {
    let newErrors = {};
    if (!data.get("bmi") || data.get("bmi") < 10 || data.get("bmi") > 60) {
      newErrors.bmi = "BMI must be between 10 and 60";
    }
    if (!data.get("age") || data.get("age") < 1 || data.get("age") > 120) {
      newErrors.age = "Age must be between 1 and 120";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);
    setErrors({});
    
    const formData = new FormData(e.target);
    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    const payload = {
      BMI: Number(formData.get("bmi")),
      HighBP: Number(formData.get("highbp")),
      HighChol: Number(formData.get("highchol")),
      PhysActivity: Number(formData.get("physactivity")),
      Age: Number(formData.get("age")),
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Server Error");
      }

      const data = await response.json();
      onResult(data.prediction, data.probability);
    } catch (error) {
      console.error(error);
      setApiError("Unable to connect to the analysis server. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      className="prediction-card"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="form-title">
        <FaHeartbeat style={{ color: "#ef4444", marginRight: "10px" }} />
        Health Analysis
      </h2>

      <AnimatePresence>
        {apiError && (
          <motion.div
            className="api-error-banner"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <FaExclamationTriangle />
            <span>{apiError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="form-grid">
        <div className="form-group">
          <label>Body Mass Index (BMI)</label>
          <input
            type="number"
            step="0.1"
            name="bmi"
            placeholder="e.g. 24.5"
            className={errors.bmi ? "error-border" : ""}
          />
          {errors.bmi && <span className="error-text">{errors.bmi}</span>}
        </div>

        <div className="form-group">
          <label>High Blood Pressure</label>
          <select name="highbp">
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
        </div>

        <div className="form-group">
          <label>High Cholesterol</label>
          <select name="highchol">
            <option value="0">No</option>
            <option value="1">Yes</option>
          </select>
        </div>

        <div className="form-group">
          <label>Physical Activity</label>
          <select name="physactivity">
            <option value="0">Inactive</option>
            <option value="1">Active</option>
          </select>
        </div>

        <div className="form-group">
          <label>Age Group (1-13)</label>
          <input
            type="number"
            name="age"
            placeholder="e.g. 5"
            className={errors.age ? "error-border" : ""}
          />
          {errors.age && <span className="error-text">{errors.age}</span>}
        </div>
      </div>

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? (
          <>
            <FaSpinner className="spinner" /> Analyzing...
          </>
        ) : (
          "Predict Risk"
        )}
      </button>
    </motion.form>
  );
}
