import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/EmailReport.css";

function EmailReport() {

  const [email, setEmail] = useState("");

  const sendReport = () => {

    if (!email) {

      alert("Please enter email");

      return;
    }

    emailjs.send(

      "service_25ditgc",

      "template_rzjxnu8",

      {
        to_email: email,
        name: "HealthPredict User",
        status: "High Risk",
        probability: "70.01%",
        date: new Date().toLocaleString()
      },

      "HJl39Vn4GlqXaJh5p"

    )

    .then(() => {

      /* SAVE HISTORY */

      const history =
        JSON.parse(
          localStorage.getItem(
            "reportHistory"
          )
        ) || [];

      history.unshift({

        email: email,

        date:
          new Date().toLocaleString(),

        status: "Sent"

      });

      localStorage.setItem(

        "reportHistory",

        JSON.stringify(history)

      );

      alert(
        "Email Sent Successfully"
      );

      setEmail("");

      window.location.reload();

    })

    .catch((error) => {

      console.log(error);

      alert(
        "Email Sending Failed"
      );

    });

  };

  return (

    <div className="email-report-inline">

      <input

        type="email"

        placeholder="Enter Email"

        className="email-inline-input"

        value={email}

        onChange={(e)=>
          setEmail(
            e.target.value
          )
        }

      />

      <button

        className="email-inline-btn"

        onClick={sendReport}

      >

        Send Report

      </button>

    </div>

  );

}

export default EmailReport;