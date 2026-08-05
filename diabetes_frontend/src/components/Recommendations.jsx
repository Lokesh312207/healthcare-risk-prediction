import React from "react";

import {
  FaAppleAlt,
  FaRunning,
  FaBed,
  FaUserMd
} from "react-icons/fa";

import "../styles/Recommendations.css";

function Recommendations({ status }) {

  const recommendations = [

    {
      icon:<FaAppleAlt />,
      title:"Healthy Diet",
      text:
      status === "Critical Risk"
      ? "Strict diabetic diet required."

      : status === "High Risk"
      ? "Reduce sugar and oily foods."

      : status === "Moderate Risk"
      ? "Follow balanced diet plan."

      : "Maintain balanced nutrition."
    },

    {
      icon:<FaRunning />,
      title:"Daily Exercise",
      text:
      status === "Critical Risk"
      ? "Exercise only under doctor guidance."

      : status === "High Risk"
      ? "Walk at least 30 mins daily."

      : status === "Moderate Risk"
      ? "Exercise 20 mins daily."

      : "Continue regular workouts."
    },

    {
      icon:<FaBed />,
      title:"Proper Sleep",
      text:
      status === "Critical Risk"
      ? "Maintain strict sleep schedule."

      : status === "High Risk"
      ? "Maintain 7-8 hours sleep."

      : status === "Moderate Risk"
      ? "Avoid late-night sleeping."

      : "Keep healthy sleep routine."
    },

    {
      icon:<FaUserMd />,
      title:"Medical Advice",
      text:
      status === "Critical Risk"
      ? "Immediate doctor consultation required."

      : status === "High Risk"
      ? "Consult doctor regularly."

      : status === "Moderate Risk"
      ? "Monthly health checkup recommended."

      : "Regular checkups recommended."
    }
  ];

  return (

    <div className="recommend-section">

      <h2>
        AI Recommendations
      </h2>

      <div className="recommend-grid">

        {recommendations.map((item,index)=>(

          <div
            className="recommend-card"
            key={index}
          >

            <div className="recommend-icon">

              {item.icon}

            </div>

            <h3>
              {item.title}
            </h3>

            <p>
              {item.text}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Recommendations;