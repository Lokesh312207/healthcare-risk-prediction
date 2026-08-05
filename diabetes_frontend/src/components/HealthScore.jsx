import React from "react";

import {
  PieChart,
  Pie,
  Cell
} from "recharts";

import {
  motion
} from "framer-motion";

import "../styles/HealthScore.css";

function HealthScore({

  probability

}) {

  /* SCORE */

  const score =
    Number(probability || 0);

  /* DATA */

  const data = [

    {
      name:"Score",
      value:score
    },

    {
      name:"Remaining",
      value:100 - score
    }
  ];

  /* COLORS */

  const COLORS = [

    "#00c6ff",

    "#1e293b"
  ];

  return (

    <motion.div

      className="health-score-card"

      initial={{
        opacity:0,
        y:40
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:0.7
      }}
    >

      {/* TITLE */}

      <h2>
        AI Health Score
      </h2>

      {/* CHART */}

      <div className="health-chart">

        <PieChart
          width={320}
          height={320}
        >

          <Pie

            data={data}

            dataKey="value"

            cx="50%"

            cy="50%"

            innerRadius={85}

            outerRadius={120}

            startAngle={90}

            endAngle={-270}

            paddingAngle={2}

          >

            {

              data.map((entry,index)=>(

                <Cell

                  key={index}

                  fill={COLORS[index]}
                />
              ))
            }

          </Pie>

        </PieChart>

        {/* CENTER TEXT */}

        <div className="score-center">

          <h1>

            {score.toFixed(2)}%

          </h1>

        </div>

      </div>

      {/* MESSAGE */}

      <p>

        {

          score >= 70

          ?

          "Health risk level is critical."

          :

          score >= 50

          ?

          "Health risk level is high."

          :

          score >= 30

          ?

          "Health risk level is moderate."

          :

          "Health condition looks stable."
        }

      </p>

    </motion.div>
  );
}

export default HealthScore;