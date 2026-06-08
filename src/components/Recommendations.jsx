import React from "react";

import {
  FaAppleAlt,
  FaRunning,
  FaBed,
  FaUserMd
} from "react-icons/fa";

import "../styles/Recommendations.css";

function Recommendations({ isHigh }) {

  const recommendations = [

    {
      icon:<FaAppleAlt />,
      title:"Healthy Diet",
      text:
      isHigh
      ? "Reduce sugar and oily foods."
      : "Maintain balanced nutrition."
    },

    {
      icon:<FaRunning />,
      title:"Daily Exercise",
      text:
      isHigh
      ? "Walk at least 30 mins daily."
      : "Continue regular workouts."
    },

    {
      icon:<FaBed />,
      title:"Proper Sleep",
      text:
      isHigh
      ? "Maintain 7-8 hours sleep."
      : "Keep healthy sleep routine."
    },

    {
      icon:<FaUserMd />,
      title:"Medical Advice",
      text:
      isHigh
      ? "Consult doctor regularly."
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