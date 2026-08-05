import React from "react";

import {

  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend

} from "recharts";

const COLORS = [

  "#00e676",
  "#ff5252"
];

function RiskChart({ probability }) {

  /* FIXED */

  const highRisk =
    parseFloat(probability);

  const lowRisk =
    100 - highRisk;

  const data = [

    {
      name:"Low Risk",
      value:Number(
        lowRisk.toFixed(2)
      )
    },

    {
      name:"High Risk",
      value:Number(
        highRisk.toFixed(2)
      )
    }

  ];

  return (

    <div className="risk-chart-container">

      {/* TOP STATS */}

      <div className="risk-stats">

        {/* LOW */}

        <div className="risk-box low">

          <h3>
            Low Risk
          </h3>

          <p>

            {
              lowRisk.toFixed(2)
            }%

          </p>

        </div>

        {/* HIGH */}

        <div className="risk-box high">

          <h3>
            High Risk
          </h3>

          <p>

            {
              highRisk.toFixed(2)
            }%

          </p>

        </div>

      </div>

      {/* CHART */}

      <div className="chart-wrapper">

        <ResponsiveContainer
          width="100%"
          height={350}
        >

          <PieChart>

            <Pie

              data={data}

              cx="50%"

              cy="50%"

              innerRadius={70}

              outerRadius={110}

              paddingAngle={5}

              dataKey="value"

              label

              animationDuration={1500}
            >

              {

                data.map(
                  (entry,index) => (

                    <Cell

                      key={`cell-${index}`}

                      fill={COLORS[index]}
                    />
                  )
                )
              }

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default RiskChart;