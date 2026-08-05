import React, {

  useState,
  useEffect

} from "react";

import {

  FaBars,
  FaTimes,
  FaChartPie,
  FaHistory,
  FaHeartbeat,
  FaCog,
  FaUserMd,
  FaComments,
  FaUserInjured

} from "react-icons/fa";

import "../styles/sidebar.css";

function Sidebar({

  activeTab,
  setActiveTab

}) {

  /* SIDEBAR STATE */

  const [open,setOpen] =
    useState(true);

  /* BODY CLASS */

  useEffect(()=>{

    if(open){

      document.body.classList.add(
        "sidebar-open"
      );

      document.body.classList.remove(
        "sidebar-closed"
      );

    } else {

      document.body.classList.add(
        "sidebar-closed"
      );

      document.body.classList.remove(
        "sidebar-open"
      );
    }

  },[open]);

  /* TOGGLE */

  const toggleSidebar = ()=>{

    setOpen(!open);
  };

  return (

    <>

      {/* TOGGLE BUTTON */}

      <div

        className="sidebar-toggle"

        onClick={toggleSidebar}

      >

        {

          open

          ?

          <FaTimes />

          :

          <FaBars />
        }

      </div>

      {/* SIDEBAR */}

      <aside

        className={

          open

          ?

          "sidebar open"

          :

          "sidebar closed"
        }

      >

        {/* LOGO */}

        <div className="sidebar-logo">

          <FaHeartbeat />

          {

            open &&

            <h2>
              HealthAI
            </h2>
          }

        </div>

        {/* MENU */}

        <ul>

          {/* DASHBOARD */}

          <li

            className={

              activeTab === "dashboard"

              ?

              "active"

              :

              ""
            }

            onClick={()=>{

              setActiveTab(
                "dashboard"
              );
            }}

          >

            <FaChartPie />

            {

              open &&

              <span>
                Dashboard
              </span>
            }

          </li>

          {/* HISTORY */}

          <li

            className={

              activeTab === "history"

              ?

              "active"

              :

              ""
            }

            onClick={()=>{

              setActiveTab(
                "history"
              );
            }}

          >

            <FaHistory />

            {

              open &&

              <span>
                History
              </span>
            }

          </li>

          {/* ANALYTICS */}

          <li

            className={

              activeTab === "analytics"

              ?

              "active"

              :

              ""
            }

            onClick={()=>{

              setActiveTab(
                "analytics"
              );
            }}

          >

            <FaHeartbeat />

            {

              open &&

              <span>
                Analytics
              </span>
            }

          </li>
          {/* PATIENTS */}

                  <li

                    onClick={() => {

                      window.location.href =
                        "/patients";

                    }}

                  >

                    <FaUserInjured />

                    {

                      open &&

                      <span>

                        Patients

                      </span>

                    }

                  </li>

          {/* DOCTORS */}

          <li

            className={

              activeTab === "doctor"

              ?

              "active"

              :

              ""
            }

            onClick={()=>{

              setActiveTab(
                "doctor"
              );
            }}

          >

            <FaUserMd />

            {

              open &&

              <span>
                Doctors
              </span>
            }

          </li>

          {/* AI CHAT */}

          <li

            className={

              activeTab === "chatbot"

              ?

              "active"

              :

              ""
            }

            onClick={()=>{

              setActiveTab(
                "chatbot"
              );
            }}

          >

            <FaComments />

            {

              open &&

              <span>
                AI Chat
              </span>
            }

          </li>

          {/* SETTINGS */}

          <li

            className={

              activeTab === "settings"

              ?

              "active"

              :

              ""
            }

            onClick={()=>{

              setActiveTab(
                "settings"
              );
            }}

          >

            <FaCog />

            {

              open &&

              <span>
                Settings
              </span>
            }

          </li>

        </ul>

      </aside>

    </>
  );
}

export default Sidebar;