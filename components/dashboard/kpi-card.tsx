"use client"

import { cn } from "@/lib/utils"
import { ArrowDown, ArrowUp, TrendingUp } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface KpiCardProps {
  title: string
  value: string
  change?: number
  changeLabel?: string
  icon: LucideIcon
  variant?: "purple" | "pink" | "magenta" | "violet"
}

const variants = {
  purple: {
    iconBg: "bg-neon-purple/20",
    iconColor: "text-neon-purple",
    glow: "shadow-[0_0_30px_-5px_oklch(0.65_0.28_300_/_0.3)]",
    border: "border-neon-purple/20",
  },
  pink: {
    iconBg: "bg-neon-pink/20",
    iconColor: "text-neon-pink",
    glow: "shadow-[0_0_30px_-5px_oklch(0.75_0.25_330_/_0.3)]",
    border: "border-neon-pink/20",
  },
  magenta: {
    iconBg: "bg-neon-magenta/20",
    iconColor: "text-neon-magenta",
    glow: "shadow-[0_0_30px_-5px_oklch(0.70_0.30_320_/_0.3)]",
    border: "border-neon-magenta/20",
  },
  violet: {
    iconBg: "bg-neon-violet/20",
    iconColor: "text-neon-violet",
    glow: "shadow-[0_0_30px_-5px_oklch(0.55_0.25_290_/_0.3)]",
    border: "border-neon-violet/20",
  },
}

export function KpiCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  variant = "purple",
}: KpiCardProps) {
  const v = variants[variant]
  const isPositive = change && change > 0
  const isNegative = change && change < 0

  return (
    <div
      className={cn(
        "bg-card/60 backdrop-blur-xl border border-border/50 rounded-xl p-6 relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_-5px_oklch(0.65_0.28_300_/_0.25)]",
        v.glow,
        v.border
      )}
    >
      {/* Background gradient accent */}
      <div
        className={cn(
          "absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-20 blur-3xl",
          variant === "purple" && "bg-neon-purple",
          variant === "pink" && "bg-neon-pink",
          variant === "magenta" && "bg-neon-magenta",
          variant === "violet" && "bg-neon-violet"
        )}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {title}
            </p>
            <h3 className="text-3xl font-bold text-foreground tracking-tight">
              {value}
            </h3>
          </div>
          <div className={cn("p-3 rounded-xl", v.iconBg)}>
            <Icon className={cn("w-6 h-6", v.iconColor)} />
          </div>
        </div>

        {change !== undefined && (
          <div className="flex items-center gap-2 mt-4">
            <div
              className={cn(
                "flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium",
                isPositive && "bg-emerald-500/20 text-emerald-400",
                isNegative && "bg-rose-500/20 text-rose-400",
                !isPositive && !isNegative && "bg-muted text-muted-foreground"
              )}
            >
              {isPositive && <ArrowUp className="w-3 h-3" />}
              {isNegative && <ArrowDown className="w-3 h-3" />}
              {!isPositive && !isNegative && <TrendingUp className="w-3 h-3" />}
              <span>{Math.abs(change)}%</span>
            </div>
            {changeLabel && (
              <span className="text-xs text-muted-foreground">
                {changeLabel}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
