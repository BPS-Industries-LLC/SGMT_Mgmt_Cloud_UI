"use client"

import { cn } from "@/lib/utils"
import { Server, Cpu, HardDrive, Activity } from "lucide-react"

const nodes = [
  {
    name: "worker-01",
    status: "healthy",
    cpu: 45,
    memory: 62,
    tasks: 12,
  },
  {
    name: "worker-02",
    status: "healthy",
    cpu: 78,
    memory: 84,
    tasks: 18,
  },
  {
    name: "worker-03",
    status: "warning",
    cpu: 92,
    memory: 88,
    tasks: 24,
  },
  {
    name: "scheduler",
    status: "healthy",
    cpu: 23,
    memory: 41,
    tasks: 3,
  },
]

export function ClusterStatus() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {nodes.map((node) => (
        <div
          key={node.name}
          className={cn(
            "p-4 rounded-lg border transition-all duration-200",
            "bg-gradient-to-br from-muted/30 to-transparent",
            node.status === "healthy"
              ? "border-emerald-500/30 hover:border-emerald-500/50"
              : node.status === "warning"
              ? "border-amber-500/30 hover:border-amber-500/50"
              : "border-rose-500/30 hover:border-rose-500/50"
          )}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-neon-purple" />
              <span className="text-sm font-medium text-foreground">
                {node.name}
              </span>
            </div>
            <div
              className={cn(
                "w-2 h-2 rounded-full",
                node.status === "healthy" && "bg-emerald-400 shadow-[0_0_8px_2px_rgb(52_211_153_/_0.5)]",
                node.status === "warning" && "bg-amber-400 shadow-[0_0_8px_2px_rgb(251_191_36_/_0.5)]",
                node.status === "error" && "bg-rose-400 shadow-[0_0_8px_2px_rgb(251_113_133_/_0.5)]"
              )}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Cpu className="w-3 h-3" />
                CPU
              </div>
              <span
                className={cn(
                  "font-mono",
                  node.cpu > 90 ? "text-rose-400" : node.cpu > 70 ? "text-amber-400" : "text-emerald-400"
                )}
              >
                {node.cpu}%
              </span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  node.cpu > 90
                    ? "bg-gradient-to-r from-rose-500 to-rose-400"
                    : node.cpu > 70
                    ? "bg-gradient-to-r from-amber-500 to-amber-400"
                    : "bg-gradient-to-r from-neon-purple to-neon-pink"
                )}
                style={{ width: `${node.cpu}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-muted-foreground">
                <HardDrive className="w-3 h-3" />
                Memory
              </div>
              <span
                className={cn(
                  "font-mono",
                  node.memory > 90 ? "text-rose-400" : node.memory > 70 ? "text-amber-400" : "text-emerald-400"
                )}
              >
                {node.memory}%
              </span>
            </div>
            <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-border/50">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Activity className="w-3 h-3" />
                Active Tasks
              </div>
              <span className="font-mono text-neon-lavender">{node.tasks}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
