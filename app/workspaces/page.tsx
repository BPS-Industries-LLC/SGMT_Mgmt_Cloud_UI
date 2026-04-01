"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { Plus, FolderKanban, MoreHorizontal, Users, Clock } from "lucide-react"

const workspaces = [
  { id: 1, name: "Production Pipeline", projects: 12, members: 5, lastActive: "2 hours ago", status: "active" },
  { id: 2, name: "Analytics Engine", projects: 8, members: 3, lastActive: "5 hours ago", status: "active" },
  { id: 3, name: "ML Training Jobs", projects: 15, members: 7, lastActive: "1 day ago", status: "active" },
  { id: 4, name: "Data Ingestion", projects: 6, members: 4, lastActive: "3 hours ago", status: "active" },
  { id: 5, name: "Report Generator", projects: 4, members: 2, lastActive: "1 week ago", status: "inactive" },
  { id: 6, name: "ETL Workflows", projects: 9, members: 6, lastActive: "30 minutes ago", status: "active" },
]

export default function WorkspacesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Workspaces</h1>
            <p className="text-muted-foreground mt-1">Manage your project workspaces and teams</p>
          </div>
          <Button className="bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" />
            New Workspace
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workspaces.map((workspace) => (
            <GlassPanel key={workspace.id} className="p-5 hover:border-neon-purple/50 transition-all cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 flex items-center justify-center">
                  <FolderKanban className="w-5 h-5 text-neon-purple" />
                </div>
                <button className="p-1 rounded hover:bg-accent">
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <h3 className="text-lg font-semibold text-foreground mt-4">{workspace.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{workspace.projects} projects</p>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Users className="w-3.5 h-3.5" />
                  {workspace.members} members
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  {workspace.lastActive}
                </div>
              </div>
              <div className="mt-3">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  workspace.status === "active" 
                    ? "bg-neon-green/20 text-neon-green" 
                    : "bg-muted text-muted-foreground"
                }`}>
                  {workspace.status}
                </span>
              </div>
            </GlassPanel>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
