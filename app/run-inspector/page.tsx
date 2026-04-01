"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Search, ChevronRight, Clock, Database, Cpu, HardDrive } from "lucide-react"

export default function RunInspectorPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Run Inspector</h1>
          <p className="text-muted-foreground mt-1">Deep dive into individual run executions</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Enter Run ID (e.g., run_8f3k2)..."
              className="w-full pl-10 pr-4 py-2.5 bg-card/60 backdrop-blur-xl border border-border/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <GlassPanel className="p-5">
              <h2 className="text-lg font-semibold text-foreground mb-4">Run Details: run_8f3k2</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Pipeline</p>
                  <p className="text-sm text-foreground mt-1">data_ingestion_v2</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Status</p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-neon-green/20 text-neon-green mt-1">
                    Success
                  </span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Start Time</p>
                  <p className="text-sm text-foreground mt-1">2024-01-15 14:30:00 UTC</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Duration</p>
                  <p className="text-sm text-foreground mt-1">2m 34s</p>
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-5">
              <h2 className="text-lg font-semibold text-foreground mb-4">Execution Steps</h2>
              <div className="space-y-3">
                {[
                  { name: "Initialize", duration: "0.5s", status: "success" },
                  { name: "Fetch Data", duration: "45s", status: "success" },
                  { name: "Transform", duration: "1m 20s", status: "success" },
                  { name: "Validate", duration: "15s", status: "success" },
                  { name: "Load", duration: "14s", status: "success" },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-background/50 hover:bg-accent/50 transition-colors cursor-pointer">
                    <div className="w-6 h-6 rounded-full bg-neon-green/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-neon-green" />
                    </div>
                    <span className="text-sm font-medium text-foreground flex-1">{step.name}</span>
                    <span className="text-xs text-muted-foreground">{step.duration}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>

          <div className="space-y-4">
            <GlassPanel className="p-5">
              <h2 className="text-lg font-semibold text-foreground mb-4">Resource Usage</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-neon-purple" />
                      <span className="text-sm text-muted-foreground">CPU</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">78%</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-neon-purple to-neon-pink rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <HardDrive className="w-4 h-4 text-neon-cyan" />
                      <span className="text-sm text-muted-foreground">Memory</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">4.2 GB</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div className="h-full w-[52%] bg-gradient-to-r from-neon-cyan to-neon-green rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-neon-pink" />
                      <span className="text-sm text-muted-foreground">I/O</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">1.2 GB/s</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-gradient-to-r from-neon-pink to-neon-purple rounded-full" />
                  </div>
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="p-5">
              <h2 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Records Processed</span>
                  <span className="text-sm font-medium text-foreground">1,234,567</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Errors</span>
                  <span className="text-sm font-medium text-neon-green">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Warnings</span>
                  <span className="text-sm font-medium text-yellow-500">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Retries</span>
                  <span className="text-sm font-medium text-foreground">0</span>
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
