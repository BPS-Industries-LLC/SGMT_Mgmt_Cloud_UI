"use client"

import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, Clock, PlayCircle } from "lucide-react"

const runs = [
  {
    id: "dag-001",
    name: "data_pipeline_v2",
    status: "success",
    duration: "2m 34s",
    timestamp: "2 min ago",
  },
  {
    id: "dag-002",
    name: "ml_training_job",
    status: "running",
    duration: "5m 12s",
    timestamp: "5 min ago",
  },
  {
    id: "dag-003",
    name: "etl_daily_batch",
    status: "success",
    duration: "12m 45s",
    timestamp: "15 min ago",
  },
  {
    id: "dag-004",
    name: "report_generator",
    status: "failed",
    duration: "1m 23s",
    timestamp: "32 min ago",
  },
  {
    id: "dag-005",
    name: "sync_external_api",
    status: "success",
    duration: "45s",
    timestamp: "1 hr ago",
  },
]

const statusConfig = {
  success: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    label: "Success",
  },
  failed: {
    icon: XCircle,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    label: "Failed",
  },
  running: {
    icon: PlayCircle,
    color: "text-neon-pink",
    bg: "bg-neon-pink/10",
    label: "Running",
  },
  pending: {
    icon: Clock,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    label: "Pending",
  },
}

export function RecentRunsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50">
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
              DAG Name
            </th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
              Status
            </th>
            <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
              Duration
            </th>
            <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-4">
              Timestamp
            </th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => {
            const status = statusConfig[run.status as keyof typeof statusConfig]
            const StatusIcon = status.icon
            return (
              <tr
                key={run.id}
                className="border-b border-border/30 hover:bg-muted/30 transition-colors cursor-pointer"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <code className="text-sm font-mono text-foreground">
                      {run.name}
                    </code>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                      status.bg,
                      status.color
                    )}
                  >
                    <StatusIcon className="w-3.5 h-3.5" />
                    {status.label}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-muted-foreground font-mono">
                    {run.duration}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-sm text-muted-foreground">
                    {run.timestamp}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
