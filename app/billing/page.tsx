"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GlassPanel } from "@/components/dashboard/glass-panel"
import { Button } from "@/components/ui/button"
import { CreditCard, Download, CheckCircle2, Zap } from "lucide-react"

const invoices = [
  { id: "INV-2024-001", date: "Jan 15, 2024", amount: "$2,450.00", status: "paid" },
  { id: "INV-2023-012", date: "Dec 15, 2023", amount: "$2,180.00", status: "paid" },
  { id: "INV-2023-011", date: "Nov 15, 2023", amount: "$1,950.00", status: "paid" },
  { id: "INV-2023-010", date: "Oct 15, 2023", amount: "$1,820.00", status: "paid" },
]

export default function BillingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Billing</h1>
            <p className="text-muted-foreground mt-1">Manage your subscription and payment methods</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Current Plan */}
            <GlassPanel className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-foreground">Enterprise Plan</h2>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-neon-purple/20 text-neon-purple">
                      Current
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-1 text-sm">Unlimited pipelines, priority support, custom integrations</p>
                </div>
                <Button variant="outline">Change Plan</Button>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Monthly Cost</p>
                  <p className="text-2xl font-bold text-foreground mt-1">$2,450</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Billing Cycle</p>
                  <p className="text-sm text-foreground mt-2">Monthly (renews Feb 15)</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Team Members</p>
                  <p className="text-sm text-foreground mt-2">12 / Unlimited</p>
                </div>
              </div>
            </GlassPanel>

            {/* Usage */}
            <GlassPanel className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Current Usage</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Pipeline Runs</span>
                    <span className="text-sm text-foreground">12,450 / Unlimited</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div className="h-full w-[45%] bg-gradient-to-r from-neon-purple to-neon-pink rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Compute Hours</span>
                    <span className="text-sm text-foreground">890 / 1,500 hrs</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div className="h-full w-[59%] bg-gradient-to-r from-neon-cyan to-neon-green rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Data Processed</span>
                    <span className="text-sm text-foreground">4.2 TB / 10 TB</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div className="h-full w-[42%] bg-gradient-to-r from-neon-pink to-neon-purple rounded-full" />
                  </div>
                </div>
              </div>
            </GlassPanel>

            {/* Invoices */}
            <GlassPanel className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Recent Invoices</h2>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {invoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-neon-green/20 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-neon-green" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{invoice.id}</p>
                        <p className="text-xs text-muted-foreground">{invoice.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-foreground">{invoice.amount}</span>
                      <button className="p-2 rounded-lg hover:bg-accent transition-colors">
                        <Download className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>

          <div className="space-y-6">
            {/* Payment Method */}
            <GlassPanel className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
              <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Visa ending in 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 12/2025</p>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Update Payment Method
              </Button>
            </GlassPanel>

            {/* Upgrade CTA */}
            <GlassPanel className="p-6 border-neon-purple/30 bg-gradient-to-br from-neon-purple/5 to-neon-pink/5">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-neon-pink" />
                <h2 className="text-lg font-semibold text-foreground">Need More Power?</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Upgrade to our custom Enterprise Plus plan for dedicated resources and 24/7 support.
              </p>
              <Button className="w-full bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90">
                Contact Sales
              </Button>
            </GlassPanel>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
