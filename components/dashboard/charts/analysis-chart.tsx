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
  { category: "Q1", value: 3200, color: "#a855f7" },
  { category: "Q2", value: 4100, color: "#d946ef" },
  { category: "Q3", value: 2800, color: "#ec4899" },
  { category: "Q4", value: 4800, color: "#f472b6" },
]

export function AnalysisChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <defs>
          <linearGradient id="bar1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.6} />
          </linearGradient>
          <linearGradient id="bar2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d946ef" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#a855f7" stopOpacity={0.6} />
          </linearGradient>
          <linearGradient id="bar3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ec4899" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#d946ef" stopOpacity={0.6} />
          </linearGradient>
          <linearGradient id="bar4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f472b6" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ec4899" stopOpacity={0.6} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.28 0.06 280)"
          vertical={false}
        />
        <XAxis
          dataKey="category"
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: "oklch(0.28 0.06 280)" }}
        />
        <YAxis
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${(value / 1000).toFixed(1)}K`}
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
        <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
          <Cell fill="url(#bar1)" />
          <Cell fill="url(#bar2)" />
          <Cell fill="url(#bar3)" />
          <Cell fill="url(#bar4)" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
