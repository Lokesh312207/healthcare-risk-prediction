import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function RiskChart({ probability }) {
  const data = [
    { name: "Risk", value: probability },
    { name: "Safe", value: 100 - probability }
  ];

  const COLORS = ["#ef4444", "#22c55e"];

  return (
    <PieChart width={250} height={250}>
      <Pie
        data={data}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius={80}
        label
      >
        {data.map((_, index) => (
          <Cell key={index} fill={COLORS[index]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
}
