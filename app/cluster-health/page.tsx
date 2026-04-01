"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Server, Cpu, HardDrive, Activity, Wifi, CheckCircle2, AlertTriangle } from "lucide-react"

const nodes = [
  { id: "node-01", status: "healthy", cpu: 45, memory: 62, disk: 38, uptime: "45d 12h" },
  { id: "node-02", status: "healthy", cpu: 72, memory: 58, disk: 42, uptime: "45d 12h" },
  { id: "node-03", status: "healthy", cpu: 38, memory: 71, disk: 55, uptime: "32d 8h" },
  { id: "node-04", status: "warning", cpu: 89, memory: 85, disk: 67, uptime: "45d 12h" },
  { id: "node-05", status: "healthy", cpu: 52, memory: 48, disk: 31, uptime: "18d 4h" },
  { id: "node-06", status: "healthy", cpu: 61, memory: 55, disk: 44, uptime: "45d 12h" },
]

export default function ClusterHealthPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Cluster Health</h1>
          <p className="text-muted-foreground mt-1">Monitor your infrastructure in real-time</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <GlassPanel className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neon-green/20 flex items-center justify-center">
                <Server className="w-5 h-5 text-neon-green" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Nodes</p>
                <p className="text-xl font-bold text-foreground">6</p>
              </div>
            </div>
          </GlassPanel>
          <GlassPanel className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-neon-cyan" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg CPU</p>
                <p className="text-xl font-bold text-foreground">59%</p>
              </div>
            </div>
          </GlassPanel>
          <GlassPanel className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neon-purple/20 flex items-center justify-center">
                <HardDrive className="w-5 h-5 text-neon-purple" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Memory</p>
                <p className="text-xl font-bold text-foreground">63%</p>
              </div>
            </div>
          </GlassPanel>
          <GlassPanel className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neon-pink/20 flex items-center justify-center">
                <Activity className="w-5 h-5 text-neon-pink" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Uptime</p>
                <p className="text-xl font-bold text-neon-green">99.99%</p>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Node Grid */}
        <GlassPanel className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Node Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nodes.map((node) => (
              <div
                key={node.id}
                className={`p-4 rounded-lg bg-background/50 border transition-colors ${
                  node.status === "warning" 
                    ? "border-yellow-500/30 hover:border-yellow-500/50" 
                    : "border-border/30 hover:border-neon-purple/30"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{node.id}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {node.status === "healthy" ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-neon-green" />
                        <span className="text-xs text-neon-green">Healthy</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-yellow-500" />
                        <span className="text-xs text-yellow-500">Warning</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">CPU</span>
                      <span className="text-xs text-foreground">{node.cpu}%</span>
                    </div>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          node.cpu > 80 ? "bg-yellow-500" : "bg-neon-cyan"
                        }`}
                        style={{ width: `${node.cpu}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Memory</span>
                      <span className="text-xs text-foreground">{node.memory}%</span>
                    </div>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          node.memory > 80 ? "bg-yellow-500" : "bg-neon-purple"
                        }`}
                        style={{ width: `${node.memory}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Disk</span>
                      <span className="text-xs text-foreground">{node.disk}%</span>
                    </div>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-neon-pink rounded-full"
                        style={{ width: `${node.disk}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
                  <div className="flex items-center gap-1.5">
                    <Wifi className="w-3 h-3 text-neon-green" />
                    <span className="text-xs text-muted-foreground">Connected</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Uptime: {node.uptime}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </DashboardLayout>
  )
}
