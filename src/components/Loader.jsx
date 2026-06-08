import React from "react";

import {
  FaHeartbeat
} from "react-icons/fa";

import "../styles/Loader.css";

function Loader() {

  return (

    <div className="loader-container">

      <div className="loader-box">

        <FaHeartbeat className="loader-icon" />

        <h2>
          AI Analyzing Health Data...
        </h2>

        <div className="loader-bar">

          <div className="loader-progress">

          </div>

        </div>

        <p>
          Please wait while our AI model
          predicts health risk.
        </p>

      </div>

    </div>
  );
}

export default Loader;