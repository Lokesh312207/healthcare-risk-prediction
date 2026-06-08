import React from "react";

import {
  FaHistory,
  FaHeartbeat
} from "react-icons/fa";

import "../styles/PredictionHistory.css";

function PredictionHistory() {

  const history = JSON.parse(

    localStorage.getItem(
      "predictionHistory"
    )

  ) || [];

  return (

    <div className="history-section">

      {/* HEADER */}

      <div className="history-header">

        <FaHistory className="history-icon" />

        <h2>
          Prediction History
        </h2>

      </div>

      {/* EMPTY */}

      {history.length === 0 ? (

        <div className="empty-history">

          No prediction history found.

        </div>

      ) : (

        <div className="history-grid">

          {history.map((item,index) => (

            <div
              className="history-card"
              key={index}
            >

              <div className="history-top">

                <FaHeartbeat />

                <span>

                  {item.status}

                </span>

              </div>

              <h3>

                {Number(item.probability)
                .toFixed(2)}%

              </h3>

              <p>
                {item.date}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default PredictionHistory;