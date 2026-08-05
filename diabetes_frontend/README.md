# 🏥 Predictive Healthcare Analytics for Early Disease Risk Detection

An AI-powered Healthcare Analytics System that predicts disease risk using a Machine Learning Random Forest Model and provides complete patient management features for healthcare professionals.

---

## 🚀 Live Project

### GitHub Profile
https://github.com/Lokesh312207

### Project Repository
https://github.com/Lokesh312207/healthcare-risk-prediction

---

# 📌 Project Overview

Predictive Healthcare Analytics is a full-stack web application developed to help healthcare providers identify disease risks at an early stage using Machine Learning.

The system allows:

- User Registration & Login
- Patient Management
- Disease Risk Prediction
- Risk Probability Analysis
- Prediction History Tracking
- Patient Record Management
- Analytics Dashboard
- PDF Report Generation
- AI Health Recommendations

The prediction engine is built using a Random Forest Classifier trained on healthcare-related parameters.

---

# 🎯 Features

## Authentication System

- User Registration
- Secure Login
- Protected Routes
- Session Management

---

## Patient Management

- Add Patient
- Update Patient
- Delete Patient
- View Patient Records
- Store Patient Information in MongoDB Atlas

---

## Disease Risk Prediction

Predict disease risk using:

- BMI
- Blood Pressure
- Cholesterol
- Physical Activity
- Age

Outputs:

- Low Risk
- Moderate Risk
- High Risk
- Critical Risk

Along with prediction probability.

---

## Dashboard Analytics

- Total Predictions
- Patient Statistics
- Healthcare Insights
- Risk Analytics

---

## Prediction History

- Stores all prediction results
- Fetches prediction history from MongoDB
- Displays previous patient predictions

---

## PDF Report Generation

Generate downloadable reports containing:

- Patient Details
- Risk Probability
- Disease Risk Category
- Recommendations

---

## AI Healthcare Assistant

Interactive AI Assistant to help users understand:

- Health Risks
- Recommendations
- Disease Prevention Tips

---

# 🤖 Machine Learning Model

## Algorithm Used

Random Forest Classifier

### Why Random Forest?

- High Accuracy
- Handles Healthcare Data Efficiently
- Reduces Overfitting
- Robust Predictions

### Input Features

| Feature | Description |
|----------|------------|
| BMI | Body Mass Index |
| BP | Blood Pressure |
| Cholesterol | Cholesterol Level |
| Activity | Physical Activity Score |
| Age | Patient Age |

### Output

- Disease Risk Prediction
- Risk Probability (%)
- Risk Category

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router DOM
- JavaScript
- HTML5
- CSS3

---

## Backend

- Flask
- Flask-CORS
- Python

---

## Database

- MongoDB Atlas
- PyMongo

---

## Machine Learning

- Scikit-Learn
- NumPy
- Joblib
- Random Forest Classifier

---

# 📂 Project Structure

```text
healthcare-risk-prediction/
│
├── backend/
│   ├── app.py
│   ├── diabetes_model2.pkl
│   ├── requirements.txt
│   └── test_mongo.py
│
├── diabetes_frontend/
│
│   ├── public/
│
│   ├── src/
│   │
│   ├── components/
│   │   ├── AIChatbot.jsx
│   │   ├── AnalyticsCharts.jsx
│   │   ├── BottomNav.jsx
│   │   ├── DoctorAppointment.jsx
│   │   ├── Footer.jsx
│   │   ├── HealthScore.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Notification.jsx
│   │   ├── PatientTable.jsx
│   │   ├── PDFReport.jsx
│   │   ├── PredictionForm.jsx
│   │   ├── PredictionHistory.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Recommendations.jsx
│   │   ├── ResultCard.jsx
│   │   ├── RiskChart.jsx
│   │   ├── SettingsPanel.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatsCard.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Predict.jsx
│   │   ├── Analyze.jsx
│   │   ├── Patients.jsx
│   │   ├── PatientManagement.jsx
│   │   ├── About.jsx
│   │   └── Settings.jsx
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── screenshots/
│
├── README.md
│
└── .gitignore
```

---

# 📷 Project Screenshots


## Login Page

![Login](Screenshots/login.jpeg)

---

## Register Page

![Register](Screenshots/register.jpeg)

---

## Home Page

![Home](Screenshots/home.jpeg)

---
## ☀️ Light Mode

![Light Mode](Screenshots/light-mode-home.jpeg)

---

## Dashboard

![Dashboard](Screenshots/dashboard.jpeg)

---

## ☀️ Light Mode Dashboard

![Light Mode Dashboard](Screenshots/light-mode-dashboard.jpeg)

---

## Prediction Page

![Prediction](Screenshots/prediction.jpeg)

---

## Patient Management

![Patient Management](Screenshots/patient-management.jpeg)

---

## Prediction History

![Prediction History](Screenshots/prediction-history.jpeg)

---

# ⚙ Installation Guide

## Clone Repository  

```bash
git clone https://github.com/Lokesh312207/healthcare-risk-prediction.git
```

---

## Frontend Setup

```bash
cd diabetes_frontend

npm install

npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

python app.py
```

Backend runs on:

```text
http://127.0.0.1:5000
```

---

# Database Configuration

Create MongoDB Atlas Cluster.

Update MongoDB Connection String in:

```python
app.py
```

Example:

```python
client = MongoClient(
    "mongodb+srv://username:password@cluster.mongodb.net/healthdb"
)
```

---

# Future Enhancements

- Appointment Booking System
- Doctor Dashboard
- Email Notifications
- AI Chatbot Improvements
- Deep Learning Models
- Cloud Deployment
- Mobile Application

---

# 👨‍💻 Developer

### Lokesh Somapalli

B.Tech – Computer Science & Engineering (Data Science)

GitHub:

https://github.com/Lokesh312207

Project Repository:

https://github.com/Lokesh312207/healthcare-risk-prediction

---

# ⭐ Support

If you like this project:

⭐ Star the repository

🍴 Fork the repository

📢 Share with others

---

## Thank You ❤️