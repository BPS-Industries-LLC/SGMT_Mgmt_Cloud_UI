"use client"

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
  Legend,
} from "recharts"

const femaleData = [
  { revenue: 10, quantity: 100, size: 200 },
  { revenue: 20, quantity: 250, size: 300 },
  { revenue: 30, quantity: 180, size: 250 },
  { revenue: 50, quantity: 320, size: 400 },
  { revenue: 70, quantity: 400, size: 500 },
  { revenue: 90, quantity: 280, size: 350 },
  { revenue: 100, quantity: 450, size: 450 },
  { revenue: 120, quantity: 380, size: 380 },
]

const maleData = [
  { revenue: 15, quantity: 150, size: 180 },
  { revenue: 25, quantity: 200, size: 220 },
  { revenue: 45, quantity: 280, size: 320 },
  { revenue: 55, quantity: 350, size: 380 },
  { revenue: 75, quantity: 420, size: 450 },
  { revenue: 85, quantity: 300, size: 300 },
  { revenue: 110, quantity: 500, size: 550 },
]

export function ScatterChartComponent() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.28 0.06 280)"
        />
        <XAxis
          type="number"
          dataKey="revenue"
          name="Revenue"
          unit="K"
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: "oklch(0.28 0.06 280)" }}
        />
        <YAxis
          type="number"
          dataKey="quantity"
          name="Quantity"
          tick={{ fill: "oklch(0.65 0.05 280)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <ZAxis type="number" dataKey="size" range={[50, 400]} />
        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          contentStyle={{
            backgroundColor: "oklch(0.15 0.03 280)",
            border: "1px solid oklch(0.28 0.06 280)",
            borderRadius: "8px",
            boxShadow: "0 0 20px -5px oklch(0.65 0.28 300 / 0.3)",
          }}
          labelStyle={{ color: "oklch(0.95 0.02 280)" }}
        />
        <Legend
          wrapperStyle={{ paddingTop: "20px" }}
          formatter={(value) => (
            <span style={{ color: "oklch(0.75 0.05 280)", fontSize: "12px" }}>
              {value}
            </span>
          )}
        />
        <Scatter
          name="Female"
          data={femaleData}
          fill="#ec4899"
          fillOpacity={0.7}
        />
        <Scatter
          name="Male"
          data={maleData}
          fill="#a855f7"
          fillOpacity={0.7}
        />
      </ScatterChart>
    </ResponsiveContainer>
  )
}
