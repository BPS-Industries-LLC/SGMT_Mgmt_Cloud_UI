"use client"

import { Bell, ChevronDown, Search, Sparkles } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-6">
        {/* Left: Workspace selector & breadcrumbs */}
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 px-3 py-2 h-9 bg-secondary/50 hover:bg-secondary border border-border/50 rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-neon-pink neon-glow-pink" />
                <span className="text-sm font-medium">Production</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <div className="w-2 h-2 rounded-full bg-neon-pink mr-2" />
                Production
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="w-2 h-2 rounded-full bg-neon-purple mr-2" />
                Staging
              </DropdownMenuItem>
              <DropdownMenuItem>
                <div className="w-2 h-2 rounded-full bg-neon-lavender mr-2" />
                Development
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">Dashboard</span>
          </div>
        </div>

        {/* Right: Search, notifications, user */}
        <div className="flex items-center gap-3">
          {/* AI Assistant Badge */}
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 px-3 h-9 bg-gradient-to-r from-neon-purple/10 to-neon-pink/10 border border-neon-purple/30 hover:border-neon-pink/50 rounded-lg transition-all"
          >
            <Sparkles className="w-4 h-4 text-neon-pink" />
            <span className="text-sm text-foreground">AI Assistant</span>
          </Button>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="h-9 w-64 rounded-lg bg-secondary/50 border border-border/50 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground hidden sm:flex">
              ⌘K
            </kbd>
          </div>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 rounded-lg hover:bg-secondary"
          >
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-neon-pink neon-glow-pink" />
          </Button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 px-2 h-9 hover:bg-secondary rounded-lg"
              >
                <Avatar className="w-7 h-7 border border-neon-purple/30">
                  <AvatarImage src="/placeholder-user.jpg" />
                  <AvatarFallback className="bg-gradient-to-br from-neon-purple to-neon-pink text-[10px] font-bold text-primary-foreground">
                    SM
                  </AvatarFallback>
                </Avatar>
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>Admin User</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    admin@segura.io
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Team Settings</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
