"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
  Legend,
} from "recharts"

const data = [
  { month: "Jan", revenue: 4200, units: 2400 },
  { month: "Feb", revenue: 3800, units: 1398 },
  { month: "Mar", revenue: 5100, units: 3800 },
  { month: "Apr", revenue: 4780, units: 3908 },
  { month: "May", revenue: 5890, units: 4800 },
  { month: "Jun", revenue: 6390, units: 3800 },
  { month: "Jul", revenue: 7490, units: 4300 },
  { month: "Aug", revenue: 6200, units: 3200 },
  { month: "Sep", revenue: 7800, units: 4500 },
  { month: "Oct", revenue: 8100, units: 5200 },
  { month: "Nov", revenue: 9200, units: 4800 },
  { month: "Dec", revenue: 10500, units: 5800 },
]

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#a855f7" stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="unitsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ec4899" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#ec4899" stopOpacity={0.2} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.28 0.06 280)"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: "oklch(0.28 0.06 280)" }}
        />
        <YAxis
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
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
          formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
        />
        <Legend
          wrapperStyle={{ paddingTop: "20px" }}
          formatter={(value) => (
            <span style={{ color: "oklch(0.75 0.05 280)", fontSize: "12px" }}>
              {value}
            </span>
          )}
        />
        <Bar
          dataKey="revenue"
          name="Total Revenue"
          fill="url(#revenueGradient)"
          radius={[4, 4, 0, 0]}
          barSize={20}
        />
        <Line
          type="monotone"
          dataKey="units"
          name="Total Quantity"
          stroke="#ec4899"
          strokeWidth={2}
          dot={{ fill: "#ec4899", strokeWidth: 0, r: 4 }}
          activeDot={{ r: 6, fill: "#ec4899", stroke: "#fff", strokeWidth: 2 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
