import React from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function PredictionTrendChart() {

  const history =
    JSON.parse(
      localStorage.getItem(
        "predictionHistory"
      )
    ) || [];

  const chartData =
    history
      .slice(0, 10)
      .reverse()
      .map(
        (item, index) => ({
          name:
            `P${index + 1}`,
          probability:
            Number(
              item.probability
            )
        })
      );

  return (

    <div
      className="trend-chart"
    >

      <h2>
        Prediction Trends
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <LineChart
          data={chartData}
        >

          <CartesianGrid
            strokeDasharray="3 3"
          />

          <XAxis
            dataKey="name"
          />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="probability"
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default PredictionTrendChart;