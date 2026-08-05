import React from "react";

import {

  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend

} from "recharts";

import "../styles/AnalyticsCharts.css";

/* WEEKLY DATA */

const weeklyData = [

  {
    name:"Mon",
    risk:30
  },

  {
    name:"Tue",
    risk:45
  },

  {
    name:"Wed",
    risk:25
  },

  {
    name:"Thu",
    risk:60
  },

  {
    name:"Fri",
    risk:40
  },

  {
    name:"Sat",
    risk:35
  },

  {
    name:"Sun",
    risk:20
  }
];

/* PIE DATA */

const pieData = [

  {
    name:"Low Risk",
    value:70
  },

  {
    name:"High Risk",
    value:30
  }
];

const COLORS = [

  "#00e676",
  "#ff5252"
];

function AnalyticsCharts() {

  return (

    <div className="analytics-section">

      <h1 className="analytics-title">

        Advanced AI Analytics

      </h1>

      <div className="analytics-grid">

        {/* BAR CHART */}

        <div className="analytics-card">

          <h2>
            Weekly Health Analytics
          </h2>

          <div className="analytics-chart">

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <BarChart
                data={weeklyData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="risk"
                  fill="#00c6ff"
                  radius={[10,10,0,0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* LINE CHART */}

        <div className="analytics-card">

          <h2>
            AI Risk Trend
          </h2>

          <div className="analytics-chart">

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart
                data={weeklyData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Line

                  type="monotone"

                  dataKey="risk"

                  stroke="#00e676"

                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* PIE CHART */}

        <div className="analytics-card full-width">

          <h2>
            Patient Risk Distribution
          </h2>

          <div className="analytics-chart">

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <PieChart>

                <Pie

                  data={pieData}

                  cx="50%"

                  cy="50%"

                  outerRadius={120}

                  dataKey="value"

                  label
                >

                  {

                    pieData.map(
                      (entry,index) => (

                        <Cell

                          key={index}

                          fill={
                            COLORS[index]
                          }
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

      </div>

    </div>
  );
}

export default AnalyticsCharts;