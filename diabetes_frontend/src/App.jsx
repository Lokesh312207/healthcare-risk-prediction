import React, { useEffect, useState } from "react";

import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Predict from "./pages/Predict";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientManagement from "./pages/PatientManagement";

import "./App.css";

function App() {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  useEffect(() => {

    const loginStatus =
      localStorage.getItem("isLoggedIn");

    if (loginStatus === "true") {

      setIsLoggedIn(true);

    } else {

      setIsLoggedIn(false);
    }

  }, []);

  useEffect(() => {

    document.body.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem(
      "theme",
      theme
    );

  }, [theme]);

  return (

    <Routes>

      {/* LOGIN */}

      <Route
        path="/"
        element={
          isLoggedIn
            ? <Navigate to="/home" />
            : <Login />
        }
      />

      {/* REGISTER */}

      <Route
        path="/register"
        element={<Register />}
      />

      {/* HOME */}

      <Route
        path="/home"
        element={
          isLoggedIn
            ? (
              <Home
                theme={theme}
                setTheme={setTheme}
              />
            )
            : <Navigate to="/" />
        }
      />

      {/* ABOUT */}

      <Route
        path="/about"
        element={
          isLoggedIn
            ? (
              <About
                theme={theme}
                setTheme={setTheme}
              />
            )
            : <Navigate to="/" />
        }
      />

      {/* PREDICT */}

      <Route
        path="/predict"
        element={
          isLoggedIn
            ? (
              <Predict
                theme={theme}
                setTheme={setTheme}
              />
            )
            : <Navigate to="/" />
        }
      />

      {/* DASHBOARD */}

      <Route
        path="/dashboard"
        element={
          isLoggedIn
            ? (
              <Dashboard
                theme={theme}
                setTheme={setTheme}
              />
            )
            : <Navigate to="/" />
        }
      />

      {/* PATIENT MANAGEMENT */}

      <Route
        path="/patients"
        element={<PatientManagement />}
      />

      {/* INVALID ROUTE */}

      <Route
        path="*"
        element={<Navigate to="/" />}
      />

    </Routes>
  );
}

export default App;