"use client"

import { cn } from "@/lib/utils"

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  title?: string
  action?: React.ReactNode
  neonAccent?: "purple" | "pink" | "magenta" | "none"
}

export function GlassPanel({
  children,
  className,
  title,
  action,
  neonAccent = "purple",
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-card/60 backdrop-blur-xl border border-border/50 rounded-xl",
        neonAccent === "purple" && "shadow-[0_0_30px_-10px_oklch(0.65_0.28_300_/_0.2)]",
        neonAccent === "pink" && "shadow-[0_0_30px_-10px_oklch(0.75_0.25_330_/_0.2)]",
        neonAccent === "magenta" && "shadow-[0_0_30px_-10px_oklch(0.70_0.30_320_/_0.2)]",
        className
      )}
    >
      {/* Subtle top border gradient */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-px",
          neonAccent === "purple" &&
            "bg-gradient-to-r from-transparent via-neon-purple/50 to-transparent",
          neonAccent === "pink" &&
            "bg-gradient-to-r from-transparent via-neon-pink/50 to-transparent",
          neonAccent === "magenta" &&
            "bg-gradient-to-r from-transparent via-neon-magenta/50 to-transparent",
          neonAccent === "none" && "hidden"
        )}
      />

      {(title || action) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
          {title && (
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          )}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  )
}
