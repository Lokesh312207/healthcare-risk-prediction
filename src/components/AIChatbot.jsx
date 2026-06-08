import React, { useState } from "react";

import {

  FaRobot,
  FaPaperPlane,
  FaUserCircle

} from "react-icons/fa";

import "../styles/AIChatbot.css";

function AIChatbot() {

  const [messages,setMessages] =
    useState([

      {

        sender:"bot",

        text:
        "Hello! I am your AI Healthcare Assistant."
      }

    ]);

  const [input,setInput] =
    useState("");

  /* SEND MESSAGE */

  const sendMessage = () => {

    if(!input.trim()) return;

    const userMessage = {

      sender:"user",

      text:input
    };

    /* BOT REPLY */

    let botReply =

      "Please maintain healthy lifestyle.";

    if(

      input.toLowerCase()
      .includes("fever")
    ){

      botReply =
      "Drink more water and take proper rest.";
    }

    if(

      input.toLowerCase()
      .includes("heart")
    ){

      botReply =
      "Regular cardio exercise is recommended.";
    }

    if(

      input.toLowerCase()
      .includes("diabetes")
    ){

      botReply =
      "Avoid sugar and maintain balanced diet.";
    }

    const botMessage = {

      sender:"bot",

      text:botReply
    };

    setMessages([

      ...messages,

      userMessage,

      botMessage
    ]);

    setInput("");
  };

  return (

    <div className="chatbot-page">

      {/* HEADER */}

      <div className="chatbot-header">

        <FaRobot />

        <h2>
          AI Healthcare Assistant
        </h2>

      </div>

      {/* CHAT BODY */}

      <div className="chatbot-body">

        {

          messages.map((msg,index)=>(

            <div

              key={index}

              className={

                msg.sender === "user"

                ?

                "chat-message user"

                :

                "chat-message bot"
              }
            >

              <div className="chat-icon">

                {

                  msg.sender === "user"

                  ?

                  <FaUserCircle />

                  :

                  <FaRobot />
                }

              </div>

              <div className="chat-text">

                {msg.text}

              </div>

            </div>

          ))
        }

      </div>

      {/* INPUT */}

      <div className="chatbot-input">

        <input

          type="text"

          placeholder=
          "Ask health questions..."

          value={input}

          onChange={(e)=>
            setInput(e.target.value)
          }
        />

        <button
          onClick={sendMessage}
        >

          <FaPaperPlane />

        </button>

      </div>

    </div>
  );
}

export default AIChatbot;