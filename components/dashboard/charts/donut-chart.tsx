"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts"

const data = [
  { name: "Female", value: 14, color: "#ec4899" },
  { name: "Male", value: 86, color: "#a855f7" },
]

export function DonutChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
          filter="url(#glow)"
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.color}
              stroke="transparent"
            />
          ))}
        </Pie>
        <Legend
          verticalAlign="bottom"
          formatter={(value, entry: { payload?: { value?: number } }) => (
            <span style={{ color: "oklch(0.75 0.05 280)", fontSize: "12px" }}>
              {value} ({entry.payload?.value ?? 0}%)
            </span>
          )}
        />
        <text
          x="50%"
          y="45%"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fill: "#ec4899", fontSize: "24px", fontWeight: "bold" }}
        >
          14%
        </text>
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fill: "oklch(0.65 0.05 280)", fontSize: "12px" }}
        >
          Female
        </text>
      </PieChart>
    </ResponsiveContainer>
  )
}
