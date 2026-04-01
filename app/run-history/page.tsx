"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { Download, Filter, Search, CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react"

const runs = [
  { id: "run_8f3k2", pipeline: "data_ingestion_v2", status: "success", duration: "2m 34s", startTime: "2024-01-15 14:30:00", records: "1.2M" },
  { id: "run_7g4l3", pipeline: "ml_training_pipeline", status: "running", duration: "15m 22s", startTime: "2024-01-15 14:15:00", records: "850K" },
  { id: "run_6h5m4", pipeline: "report_generator", status: "success", duration: "45s", startTime: "2024-01-15 14:00:00", records: "50K" },
  { id: "run_5i6n5", pipeline: "etl_workflow_prod", status: "failed", duration: "1m 12s", startTime: "2024-01-15 13:45:00", records: "0" },
  { id: "run_4j7o6", pipeline: "analytics_aggregator", status: "success", duration: "3m 18s", startTime: "2024-01-15 13:30:00", records: "2.5M" },
  { id: "run_3k8p7", pipeline: "data_ingestion_v2", status: "success", duration: "2m 28s", startTime: "2024-01-15 13:00:00", records: "1.1M" },
  { id: "run_2l9q8", pipeline: "ml_inference", status: "warning", duration: "8m 45s", startTime: "2024-01-15 12:30:00", records: "500K" },
  { id: "run_1m0r9", pipeline: "backup_job", status: "success", duration: "12m 00s", startTime: "2024-01-15 12:00:00", records: "10M" },
]

const statusConfig = {
  success: { icon: CheckCircle2, color: "text-neon-green", bg: "bg-neon-green/20" },
  running: { icon: Clock, color: "text-neon-cyan", bg: "bg-neon-cyan/20" },
  failed: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/20" },
  warning: { icon: AlertCircle, color: "text-yellow-500", bg: "bg-yellow-500/20" },
}

export default function RunHistoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Run History</h1>
            <p className="text-muted-foreground mt-1">View and analyze past pipeline executions</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <GlassPanel className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search runs..."
                className="w-full pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Run ID</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Pipeline</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Duration</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Start Time</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Records</th>
                </tr>
              </thead>
              <tbody>
                {runs.map((run) => {
                  const status = statusConfig[run.status as keyof typeof statusConfig]
                  const StatusIcon = status.icon
                  return (
                    <tr key={run.id} className="border-b border-border/30 hover:bg-accent/50 transition-colors cursor-pointer">
                      <td className="py-3 px-4">
                        <code className="text-sm text-neon-purple font-mono">{run.id}</code>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground">{run.pipeline}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {run.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{run.duration}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{run.startTime}</td>
                      <td className="py-3 px-4 text-sm text-foreground font-medium">{run.records}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </GlassPanel>
      </div>
    </DashboardLayout>
  )
}
