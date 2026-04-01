"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FolderKanban,
  GitBranch,
  History,
  Search,
  Terminal,
  KeyRound,
  CreditCard,
  Server,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useState } from "react"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: FolderKanban, label: "Workspaces", href: "/workspaces" },
  { icon: GitBranch, label: "DAG Viewer", href: "/dag-viewer" },
  { icon: History, label: "Run History", href: "/run-history" },
  { icon: Search, label: "Run Inspector", href: "/run-inspector" },
  { icon: Terminal, label: "Logs Viewer", href: "/logs" },
  { icon: KeyRound, label: "API Keys", href: "/api-keys" },
  { icon: CreditCard, label: "Billing", href: "/billing" },
  { icon: Server, label: "Cluster Health", href: "/cluster-health" },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen transition-all duration-300 ease-in-out",
        "bg-sidebar/80 backdrop-blur-xl border-r border-sidebar-border",
        collapsed ? "w-[72px]" : "w-[240px]"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-10 h-10 flex-shrink-0">
            <Image
              src="/images/sgmt-logo.png"
              alt="Segura MGMT Services"
              fill
              className="object-contain"
            />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-foreground neon-text-purple">
                SEGURA
              </span>
              <span className="text-[10px] text-muted-foreground">
                MGMT SERVICES
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-3 mt-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                "hover:bg-sidebar-accent group",
                isActive
                  ? "bg-gradient-to-r from-neon-purple/20 to-neon-pink/10 border border-neon-purple/30"
                  : "border border-transparent"
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5 flex-shrink-0 transition-colors",
                  isActive
                    ? "text-neon-pink"
                    : "text-muted-foreground group-hover:text-neon-lavender"
                )}
              />
              {!collapsed && (
                <span
                  className={cn(
                    "text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground group-hover:text-foreground"
                  )}
                >
                  {item.label}
                </span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-pink neon-glow-pink" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Settings at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-sidebar-border">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 hover:bg-sidebar-accent group"
        >
          <Settings className="w-5 h-5 text-muted-foreground group-hover:text-neon-lavender" />
          {!collapsed && (
            <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
              Settings
            </span>
          )}
        </Link>
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center hover:bg-accent transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" />
        )}
      </button>
    </aside>
  )
}
