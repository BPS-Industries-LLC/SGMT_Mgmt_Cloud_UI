"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { KpiCard } from "@/components/dashboard/kpi-card"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { RevenueChart } from "@/components/dashboard/charts/revenue-chart"
import { AnalysisChart } from "@/components/dashboard/charts/analysis-chart"
import { ScatterChartComponent } from "@/components/dashboard/charts/scatter-chart"
import { DonutChart } from "@/components/dashboard/charts/donut-chart"
import { HorizontalBarChart } from "@/components/dashboard/charts/horizontal-bar-chart"
import { StackedBarChart } from "@/components/dashboard/charts/stacked-bar-chart"
import { RecentRunsTable } from "@/components/dashboard/recent-runs-table"
import { ClusterStatus } from "@/components/dashboard/cluster-status"
import { Button } from "@/components/ui/button"
import {
  DollarSign,
  Package,
  ShoppingCart,
  Building2,
  Download,
  RefreshCw,
  Calendar,
} from "lucide-react"

export default function Dashboard() {
  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground neon-text-purple">
            Analytics Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time insights and performance metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="bg-secondary/50 border-border/50 hover:bg-secondary hover:border-neon-purple/30"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Apr 30, 2026
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="bg-secondary/50 border-border/50 hover:bg-secondary hover:border-neon-purple/30"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button
            size="sm"
            className="bg-gradient-to-r from-neon-purple to-neon-pink hover:from-neon-purple/90 hover:to-neon-pink/90 text-primary-foreground shadow-[0_0_20px_-5px_oklch(0.65_0.28_300_/_0.5)]"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          title="Total Revenue"
          value="$14.48M"
          change={12.5}
          changeLabel="vs last month"
          icon={DollarSign}
          variant="purple"
        />
        <KpiCard
          title="Total Units"
          value="32,386"
          change={8.2}
          changeLabel="vs last month"
          icon={Package}
          variant="pink"
        />
        <KpiCard
          title="Total Sales"
          value="28,774"
          change={-2.4}
          changeLabel="vs last month"
          icon={ShoppingCart}
          variant="magenta"
        />
        <KpiCard
          title="Total Brands"
          value="156"
          change={5.1}
          changeLabel="vs last month"
          icon={Building2}
          variant="violet"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <GlassPanel
          title="Revenue vs Units Sold"
          className="lg:col-span-2"
          neonAccent="purple"
          action={
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full bg-neon-purple" />
                Total Revenue
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full bg-neon-pink" />
                Total Quantity
              </div>
            </div>
          }
        >
          <RevenueChart />
        </GlassPanel>
        <GlassPanel title="Analysis R" neonAccent="pink">
          <AnalysisChart />
        </GlassPanel>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <GlassPanel
          title="Top Categories by Revenue, Units Sold and Gender"
          className="lg:col-span-2"
          neonAccent="magenta"
        >
          <ScatterChartComponent />
        </GlassPanel>
        <GlassPanel title="Gender Breakdown" neonAccent="pink">
          <DonutChart />
        </GlassPanel>
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <GlassPanel title="Age Range Breakdown" neonAccent="purple">
          <HorizontalBarChart />
        </GlassPanel>
        <GlassPanel title="Top 3 Categories by Revenue and Age" neonAccent="pink">
          <StackedBarChart />
        </GlassPanel>
      </div>

      {/* Bottom Section - Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassPanel title="Recent DAG Runs" neonAccent="purple">
          <RecentRunsTable />
        </GlassPanel>
        <GlassPanel title="Cluster Health" neonAccent="pink">
          <ClusterStatus />
        </GlassPanel>
      </div>
    </DashboardLayout>
  )
}
