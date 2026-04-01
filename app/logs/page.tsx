"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { Download, Filter, Pause, Play, Search, Terminal } from "lucide-react"
import { useState } from "react"

const logEntries = [
  { time: "14:30:45.123", level: "INFO", service: "ingestion", message: "Starting data ingestion pipeline run_8f3k2" },
  { time: "14:30:45.456", level: "DEBUG", service: "ingestion", message: "Connecting to source database: postgres://prod-db.cluster.local" },
  { time: "14:30:46.789", level: "INFO", service: "ingestion", message: "Successfully connected to source database" },
  { time: "14:30:47.012", level: "INFO", service: "transform", message: "Initializing transform stage with 4 workers" },
  { time: "14:30:48.345", level: "WARN", service: "transform", message: "Detected null values in column 'user_email', applying default transformation" },
  { time: "14:31:15.678", level: "INFO", service: "transform", message: "Processed 500,000 records" },
  { time: "14:31:45.901", level: "INFO", service: "transform", message: "Processed 1,000,000 records" },
  { time: "14:32:10.234", level: "INFO", service: "validate", message: "Starting data validation checks" },
  { time: "14:32:12.567", level: "INFO", service: "validate", message: "Schema validation passed" },
  { time: "14:32:14.890", level: "INFO", service: "validate", message: "Data quality checks passed (99.8% accuracy)" },
  { time: "14:32:18.123", level: "INFO", service: "load", message: "Beginning load to destination warehouse" },
  { time: "14:32:34.456", level: "INFO", service: "load", message: "Successfully loaded 1,234,567 records" },
  { time: "14:32:34.789", level: "INFO", service: "orchestrator", message: "Pipeline run_8f3k2 completed successfully in 2m 34s" },
]

const levelColors = {
  INFO: "text-neon-cyan",
  DEBUG: "text-muted-foreground",
  WARN: "text-yellow-500",
  ERROR: "text-red-500",
}

export default function LogsPage() {
  const [isLive, setIsLive] = useState(true)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Logs Viewer</h1>
            <p className="text-muted-foreground mt-1">Real-time log streaming and analysis</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsLive(!isLive)}>
              {isLive ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isLive ? "Pause" : "Resume"}
            </Button>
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

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search logs..."
              className="w-full pl-10 pr-4 py-2 bg-card/60 backdrop-blur-xl border border-border/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
            />
          </div>
          <div className="flex items-center gap-2">
            {["INFO", "DEBUG", "WARN", "ERROR"].map((level) => (
              <button
                key={level}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  level === "ERROR" 
                    ? "border-red-500/30 text-red-500 hover:bg-red-500/10"
                    : level === "WARN"
                    ? "border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10"
                    : level === "DEBUG"
                    ? "border-border text-muted-foreground hover:bg-accent"
                    : "border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <GlassPanel className="p-0 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-background/50">
            <Terminal className="w-4 h-4 text-neon-purple" />
            <span className="text-sm font-medium text-foreground">Log Stream</span>
            {isLive && (
              <span className="flex items-center gap-1.5 ml-auto">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-xs text-neon-green">Live</span>
              </span>
            )}
          </div>
          <div className="h-[500px] overflow-y-auto font-mono text-sm p-4 space-y-1 bg-[#0a0a12]">
            {logEntries.map((entry, i) => (
              <div key={i} className="flex items-start gap-4 hover:bg-white/5 px-2 py-1 rounded">
                <span className="text-muted-foreground shrink-0">{entry.time}</span>
                <span className={`shrink-0 w-12 ${levelColors[entry.level as keyof typeof levelColors]}`}>
                  [{entry.level}]
                </span>
                <span className="text-neon-purple shrink-0">[{entry.service}]</span>
                <span className="text-foreground/90">{entry.message}</span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </DashboardLayout>
  )
}
