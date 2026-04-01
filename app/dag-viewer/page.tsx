"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { Play, Pause, RefreshCw, ZoomIn, ZoomOut, Maximize2 } from "lucide-react"

export default function DagViewerPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">DAG Viewer</h1>
            <p className="text-muted-foreground mt-1">Visualize and monitor your workflow pipelines</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button className="bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90" size="sm">
              <Play className="w-4 h-4 mr-2" />
              Run DAG
            </Button>
          </div>
        </div>

        <GlassPanel className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Pipeline: data_ingestion_v2</h2>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-accent transition-colors">
                <ZoomOut className="w-4 h-4 text-muted-foreground" />
              </button>
              <button className="p-2 rounded-lg hover:bg-accent transition-colors">
                <ZoomIn className="w-4 h-4 text-muted-foreground" />
              </button>
              <button className="p-2 rounded-lg hover:bg-accent transition-colors">
                <Maximize2 className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
          
          {/* DAG Visualization */}
          <div className="relative h-[500px] bg-background/50 rounded-lg border border-border/50 overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 800 400">
              {/* Connection Lines */}
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              
              {/* Lines */}
              <path d="M 150 100 Q 225 100 250 150" stroke="url(#lineGradient)" strokeWidth="2" fill="none" />
              <path d="M 150 200 Q 225 200 250 175" stroke="url(#lineGradient)" strokeWidth="2" fill="none" />
              <path d="M 150 300 Q 225 300 250 200" stroke="url(#lineGradient)" strokeWidth="2" fill="none" />
              <path d="M 350 175 L 450 175" stroke="url(#lineGradient)" strokeWidth="2" fill="none" />
              <path d="M 550 175 Q 600 175 625 125" stroke="url(#lineGradient)" strokeWidth="2" fill="none" />
              <path d="M 550 175 Q 600 175 625 225" stroke="url(#lineGradient)" strokeWidth="2" fill="none" />
              
              {/* Source Nodes */}
              <g transform="translate(50, 80)">
                <rect width="100" height="40" rx="8" fill="#a855f7" fillOpacity="0.2" stroke="#a855f7" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="500">Source A</text>
              </g>
              <g transform="translate(50, 180)">
                <rect width="100" height="40" rx="8" fill="#a855f7" fillOpacity="0.2" stroke="#a855f7" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="500">Source B</text>
              </g>
              <g transform="translate(50, 280)">
                <rect width="100" height="40" rx="8" fill="#a855f7" fillOpacity="0.2" stroke="#a855f7" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="500">Source C</text>
              </g>
              
              {/* Transform Node */}
              <g transform="translate(250, 155)">
                <rect width="100" height="40" rx="8" fill="#ec4899" fillOpacity="0.2" stroke="#ec4899" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#fbcfe8" fontSize="12" fontWeight="500">Transform</text>
              </g>
              
              {/* Process Node */}
              <g transform="translate(450, 155)">
                <rect width="100" height="40" rx="8" fill="#22c55e" fillOpacity="0.2" stroke="#22c55e" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#bbf7d0" fontSize="12" fontWeight="500">Process</text>
              </g>
              
              {/* Output Nodes */}
              <g transform="translate(625, 105)">
                <rect width="100" height="40" rx="8" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#a5f3fc" fontSize="12" fontWeight="500">Output A</text>
              </g>
              <g transform="translate(625, 205)">
                <rect width="100" height="40" rx="8" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="1.5" />
                <text x="50" y="25" textAnchor="middle" fill="#a5f3fc" fontSize="12" fontWeight="500">Output B</text>
              </g>
            </svg>
          </div>
        </GlassPanel>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <GlassPanel className="p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Nodes</h3>
            <p className="text-2xl font-bold text-foreground">7</p>
          </GlassPanel>
          <GlassPanel className="p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Active Connections</h3>
            <p className="text-2xl font-bold text-neon-green">6</p>
          </GlassPanel>
          <GlassPanel className="p-4">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Last Run</h3>
            <p className="text-2xl font-bold text-neon-purple">2m ago</p>
          </GlassPanel>
        </div>
      </div>
    </DashboardLayout>
  )
}
