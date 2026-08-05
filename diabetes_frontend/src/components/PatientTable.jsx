import React, {

  useState

} from "react";

import {

  FaUserInjured,
  FaSearch

} from "react-icons/fa";

import "../styles/PatientTable.css";

function PatientTable() {

  /* GET HISTORY */

  const patients = JSON.parse(

    localStorage.getItem(
      "predictionHistory"
    )

  ) || [];

  /* SEARCH */

  const [search,setSearch] =
    useState("");

  /* SAFE FILTER */

  const filteredPatients =

    patients.filter((item)=>

      (item.name || "")
      .toLowerCase()
      .includes(

        (search || "")
        .toLowerCase()
      )

    );

  return (

    <div className="patient-table-container">

      {/* HEADER */}

      <div className="table-header">

        <div className="table-title">

          <FaUserInjured />

          <h2>
            Patient Management
          </h2>

        </div>

        {/* SEARCH */}

        <div className="search-box">

          <FaSearch />

          <input

            type="text"

            placeholder="Search patient..."

            value={search}

            onChange={(e)=>
              setSearch(e.target.value)
            }

          />

        </div>

      </div>

      {/* TABLE */}

      <div className="table-wrapper">

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Risk Status</th>

              <th>Probability</th>

              <th>Date</th>

            </tr>

          </thead>

          <tbody>

            {

              filteredPatients.length > 0

              ? (

                filteredPatients.map((item,index)=>(

                  <tr key={index}>

                    <td>
                      #{index + 1}
                    </td>

                    <td>
                      {item.name || "Patient"}
                    </td>

                    <td>

                      <span className={

                        item.status ===
                        "High Risk"

                        ? "high-risk"

                        : "low-risk"
                      }>

                        {

                          item.status ||
                          "Low Risk"
                        }

                      </span>

                    </td>

                    <td>

                      {

                        item.probability || 0

                      }%

                    </td>

                    <td>

                      {

                        item.date ||
                        "No Date"
                      }

                    </td>

                  </tr>

                ))

              )

              : (

                <tr>

                  <td
                    colSpan="5"
                    className="no-data"
                  >

                    No Patient Records Found

                  </td>

                </tr>

              )
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default PatientTable;