"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { Plus, Key, Copy, Eye, EyeOff, Trash2, MoreHorizontal } from "lucide-react"
import { useState } from "react"

const apiKeys = [
  { id: 1, name: "Production API Key", key: "sk_live_8f3k2j4l5m6n7o8p9q0r", created: "2024-01-01", lastUsed: "2 hours ago", requests: "1.2M" },
  { id: 2, name: "Development Key", key: "sk_dev_1a2b3c4d5e6f7g8h9i0j", created: "2024-01-10", lastUsed: "5 mins ago", requests: "45K" },
  { id: 3, name: "Staging Environment", key: "sk_stag_x1y2z3a4b5c6d7e8f9g0", created: "2024-01-05", lastUsed: "1 day ago", requests: "120K" },
  { id: 4, name: "CI/CD Pipeline", key: "sk_ci_m1n2o3p4q5r6s7t8u9v0", created: "2023-12-15", lastUsed: "30 mins ago", requests: "890K" },
]

export default function ApiKeysPage() {
  const [visibleKeys, setVisibleKeys] = useState<Set<number>>(new Set())

  const toggleKeyVisibility = (id: number) => {
    const newVisible = new Set(visibleKeys)
    if (newVisible.has(id)) {
      newVisible.delete(id)
    } else {
      newVisible.add(id)
    }
    setVisibleKeys(newVisible)
  }

  const maskKey = (key: string) => {
    return key.slice(0, 8) + "••••••••••••••••"
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">API Keys</h1>
            <p className="text-muted-foreground mt-1">Manage your API authentication keys</p>
          </div>
          <Button className="bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" />
            Generate New Key
          </Button>
        </div>

        <GlassPanel className="p-6">
          <div className="space-y-4">
            {apiKeys.map((apiKey) => (
              <div
                key={apiKey.id}
                className="flex items-center gap-4 p-4 rounded-lg bg-background/50 border border-border/30 hover:border-neon-purple/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 flex items-center justify-center">
                  <Key className="w-5 h-5 text-neon-purple" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-foreground">{apiKey.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="text-xs text-muted-foreground font-mono">
                      {visibleKeys.has(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                    </code>
                    <button
                      onClick={() => toggleKeyVisibility(apiKey.id)}
                      className="p-1 rounded hover:bg-accent transition-colors"
                    >
                      {visibleKeys.has(apiKey.id) ? (
                        <EyeOff className="w-3.5 h-3.5 text-muted-foreground" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                      )}
                    </button>
                    <button className="p-1 rounded hover:bg-accent transition-colors">
                      <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm">
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs">Created</p>
                    <p className="text-foreground">{apiKey.created}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs">Last Used</p>
                    <p className="text-foreground">{apiKey.lastUsed}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-xs">Requests</p>
                    <p className="text-neon-cyan font-medium">{apiKey.requests}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-accent transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">API Usage Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-background/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Requests</p>
              <p className="text-2xl font-bold text-foreground mt-1">2.25M</p>
              <p className="text-xs text-neon-green mt-1">+12% from last month</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Active Keys</p>
              <p className="text-2xl font-bold text-foreground mt-1">4</p>
              <p className="text-xs text-muted-foreground mt-1">All healthy</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Avg Response Time</p>
              <p className="text-2xl font-bold text-foreground mt-1">45ms</p>
              <p className="text-xs text-neon-green mt-1">-5ms from last week</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Error Rate</p>
              <p className="text-2xl font-bold text-neon-green mt-1">0.02%</p>
              <p className="text-xs text-muted-foreground mt-1">Within threshold</p>
            </div>
          </div>
        </GlassPanel>
      </div>
    </DashboardLayout>
  )
}
