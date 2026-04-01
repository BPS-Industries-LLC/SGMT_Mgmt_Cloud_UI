"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const data = [
  { age: "0-18", electronics: 800, clothing: 600, furniture: 400 },
  { age: "19-24", electronics: 1200, clothing: 900, furniture: 300 },
  { age: "25-34", electronics: 1800, clothing: 1200, furniture: 800 },
  { age: "35-44", electronics: 1400, clothing: 1000, furniture: 500 },
  { age: "45-54", electronics: 1000, clothing: 700, furniture: 400 },
  { age: "55-64", electronics: 600, clothing: 500, furniture: 400 },
]

export function StackedBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
      >
        <defs>
          <linearGradient id="electronics" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a855f7" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#a855f7" stopOpacity={0.7} />
          </linearGradient>
          <linearGradient id="clothing" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d946ef" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#d946ef" stopOpacity={0.7} />
          </linearGradient>
          <linearGradient id="furniture" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ec4899" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ec4899" stopOpacity={0.7} />
          </linearGradient>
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
        <Legend
          wrapperStyle={{ paddingTop: "20px" }}
          formatter={(value) => (
            <span style={{ color: "oklch(0.75 0.05 280)", fontSize: "12px" }}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </span>
          )}
        />
        <Bar
          dataKey="electronics"
          stackId="a"
          fill="url(#electronics)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="clothing"
          stackId="a"
          fill="url(#clothing)"
          radius={[0, 0, 0, 0]}
        />
        <Bar
          dataKey="furniture"
          stackId="a"
          fill="url(#furniture)"
          radius={[0, 6, 6, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
