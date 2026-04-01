"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { User, Bell, Shield, Palette, Globe, Code2, Save } from "lucide-react"
import { useState } from "react"

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Code2 },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 shrink-0">
            <GlassPanel className="p-3">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-neon-purple/20 to-neon-pink/10 text-foreground border border-neon-purple/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                  >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? "text-neon-purple" : ""}`} />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </GlassPanel>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === "profile" && (
              <GlassPanel className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Profile Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">JD</span>
                    </div>
                    <div>
                      <Button variant="outline" size="sm">Change Avatar</Button>
                      <p className="text-xs text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="John"
                        className="w-full px-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Doe"
                        className="w-full px-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue="john.doe@segura.io"
                        className="w-full px-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-foreground mb-2">Bio</label>
                      <textarea
                        rows={3}
                        defaultValue="Data Engineer at Segura MGMT Services"
                        className="w-full px-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neon-purple/50 resize-none"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <Button className="bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>
              </GlassPanel>
            )}

            {activeTab === "notifications" && (
              <GlassPanel className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { label: "Pipeline run completed", desc: "Get notified when a pipeline finishes" },
                    { label: "Pipeline failures", desc: "Immediate alerts for failed runs" },
                    { label: "Weekly summary", desc: "Receive a weekly digest of activity" },
                    { label: "Team mentions", desc: "When someone mentions you in comments" },
                    { label: "System updates", desc: "Important platform announcements" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-background/50">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                      </div>
                      <button className="relative w-11 h-6 rounded-full bg-neon-purple transition-colors">
                        <div className="absolute right-0.5 top-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
                      </button>
                    </div>
                  ))}
                </div>
              </GlassPanel>
            )}

            {activeTab === "security" && (
              <GlassPanel className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Add an extra layer of security</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Change Password</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Last changed 30 days ago</p>
                      </div>
                      <Button variant="outline" size="sm">Update</Button>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">Active Sessions</p>
                        <p className="text-xs text-muted-foreground mt-0.5">3 devices currently logged in</p>
                      </div>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            )}

            {activeTab === "appearance" && (
              <GlassPanel className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Appearance</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-3">Theme</label>
                    <div className="flex gap-3">
                      {["Dark", "Light", "System"].map((theme) => (
                        <button
                          key={theme}
                          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                            theme === "Dark"
                              ? "bg-gradient-to-r from-neon-purple/20 to-neon-pink/10 border-neon-purple/30 text-foreground"
                              : "border-border text-muted-foreground hover:text-foreground hover:bg-accent"
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-3">Accent Color</label>
                    <div className="flex gap-3">
                      {[
                        { name: "Purple", color: "bg-neon-purple" },
                        { name: "Pink", color: "bg-neon-pink" },
                        { name: "Cyan", color: "bg-neon-cyan" },
                        { name: "Green", color: "bg-neon-green" },
                      ].map((accent) => (
                        <button
                          key={accent.name}
                          className={`w-8 h-8 rounded-full ${accent.color} ${
                            accent.name === "Purple" ? "ring-2 ring-offset-2 ring-offset-background ring-white" : ""
                          }`}
                          title={accent.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </GlassPanel>
            )}

            {activeTab === "integrations" && (
              <GlassPanel className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Integrations</h2>
                <div className="space-y-4">
                  {[
                    { name: "GitHub", desc: "Connect your repositories", connected: true },
                    { name: "Slack", desc: "Get notifications in Slack", connected: true },
                    { name: "Jira", desc: "Sync with your project management", connected: false },
                    { name: "AWS", desc: "Cloud infrastructure integration", connected: true },
                    { name: "Datadog", desc: "Advanced monitoring and analytics", connected: false },
                  ].map((integration, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/30">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple/20 to-neon-pink/20 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-neon-purple" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{integration.name}</p>
                          <p className="text-xs text-muted-foreground">{integration.desc}</p>
                        </div>
                      </div>
                      <Button variant={integration.connected ? "outline" : "default"} size="sm">
                        {integration.connected ? "Disconnect" : "Connect"}
                      </Button>
                    </div>
                  ))}
                </div>
              </GlassPanel>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
