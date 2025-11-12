import type React from "react"
import { GlassCard } from "./GlassCard"
import { Send, Target, Bell, CheckCircle2 } from "lucide-react"

interface Action {
  icon: React.ReactNode
  label: string
  count: number
  color: string
  time?: string
}

export function ActionsPanel() {
  const actions: Action[] = [
    { icon: <Send className="w-5 h-5" />, label: "Jobs Applied", count: 12, color: "#00D4FF", time: "2 min ago" },
    { icon: <Target className="w-5 h-5" />, label: "Leads Found", count: 34, color: "#C77DFF", time: "15 min ago" },
    { icon: <Bell className="w-5 h-5" />, label: "Alerts Sent", count: 8, color: "#00D4FF", time: "1 hr ago" },
    {
      icon: <CheckCircle2 className="w-5 h-5" />,
      label: "Profile Updates",
      count: 3,
      color: "#7C3AED",
      time: "3 hrs ago",
    },
  ]

  const totalActions = actions.reduce((sum, action) => sum + action.count, 0)

  return (
    <GlassCard className="p-6 sticky top-24">
      <h3 className="text-xl font-bold text-white mb-2">Today's Actions</h3>
      <p className="text-sm text-[rgba(255,255,255,0.6)] mb-6">Real-time activity feed</p>

      <div className="space-y-3 mb-6">
        {actions.map((action, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)] transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-3 flex-1">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: `${action.color}15`,
                  border: `1px solid ${action.color}30`,
                }}
              >
                <div style={{ color: action.color }}>{action.icon}</div>
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{action.label}</p>
                {action.time && <p className="text-xs text-[rgba(255,255,255,0.5)]">{action.time}</p>}
              </div>
            </div>
            <span className="text-2xl font-bold ml-3" style={{ color: action.color }}>
              {action.count}
            </span>
          </div>
        ))}
      </div>

      {/* Total Actions Summary */}
      <div className="pt-4 border-t border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[rgba(255,255,255,0.7)]">Total Actions</span>
          <span className="text-3xl font-bold text-white">{totalActions}</span>
        </div>
      </div>
    </GlassCard>
  )
}
