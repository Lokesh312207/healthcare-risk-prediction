import React from "react";

import "../styles/ReportHistory.css";

function ReportHistory() {

  const reports =
    JSON.parse(
      localStorage.getItem(
        "reportHistory"
      )
    ) || [];

  return (

    <div className="report-history">

      <h2>
        📧 Report History
      </h2>

      {

        reports.length > 0

        ?

        reports.map(
          (report,index)=>(

            <div
              className="report-item"
              key={index}
            >

              <p>

                <strong>
                  Email:
                </strong>

                {" "}

                {report.email}

              </p>

              <p>

                <strong>
                  Date:
                </strong>

                {" "}

                {report.date}

              </p>

              <p>

                <strong>
                  Status:
                </strong>

                {" "}

                {report.status}

              </p>

            </div>

          )
        )

        :

        <div className="report-item">

          <p>
            No Reports Sent Yet
          </p>

        </div>

      }

    </div>

  );
}

export default ReportHistory;