"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

const data = [
  { age: "0-18", value: 1200, color: "#a855f7" },
  { age: "19-24", value: 2400, color: "#c026d3" },
  { age: "25-34", value: 3800, color: "#d946ef" },
  { age: "35-44", value: 2900, color: "#ec4899" },
  { age: "45-54", value: 2100, color: "#f472b6" },
  { age: "55-64", value: 1500, color: "#f9a8d4" },
]

export function HorizontalBarChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
      >
        <defs>
          {data.map((entry, index) => (
            <linearGradient
              key={`gradient-${index}`}
              id={`hbar-${index}`}
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor={entry.color} stopOpacity={0.8} />
              <stop offset="100%" stopColor={entry.color} stopOpacity={0.4} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.28 0.06 280)"
          horizontal={false}
        />
        <XAxis
          type="number"
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: "oklch(0.28 0.06 280)" }}
        />
        <YAxis
          type="category"
          dataKey="age"
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          width={50}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "oklch(0.15 0.03 280)",
            border: "1px solid oklch(0.28 0.06 280)",
            borderRadius: "8px",
            boxShadow: "0 0 20px -5px oklch(0.65 0.28 300 / 0.3)",
          }}
          labelStyle={{ color: "oklch(0.95 0.02 280)" }}
          itemStyle={{ color: "oklch(0.85 0.03 280)" }}
        />
        <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={`url(#hbar-${index})`} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
