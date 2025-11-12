import type React from "react"
import { NavigationGlassCard } from "./NavigationGlassCard"
import { Send, Target, Bell, CheckCircle2 } from "lucide-react"

/**
 * Activity item interface
 */
interface Activity {
  icon: React.ReactNode // Lucide icon component
  label: string // Activity description
  count: number // Activity count
  color: string // Theme color for icon and count
  time?: string // Optional timestamp
}

/**
 * ActivityFeedPanel - Real-time activity feed showing today's automated actions
 *
 * Features:
 * - Sticky positioning (follows scroll)
 * - Color-coded activity cards
 * - Icon badges for each activity type
 * - Timestamp for each activity
 * - Total actions summary at bottom
 * - Glass morphism design with hover effects
 *
 * Activity types:
 * - Jobs Applied: Applications sent automatically
 * - Leads Found: New job opportunities discovered
 * - Alerts Sent: Notifications triggered
 * - Profile Updates: Automated profile improvements
 */
export function ActivityFeedPanel() {
  // Activity feed data - in production this would come from an API
  const activities: Activity[] = [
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

  // Calculate total actions across all activity types
  const totalActions = activities.reduce((sum, activity) => sum + activity.count, 0)

  return (
    <NavigationGlassCard className="p-6 sticky top-24">
      {/* Panel header */}
      <h3 className="text-xl font-bold text-white mb-2">Today's Actions</h3>
      <p className="text-sm text-[rgba(255,255,255,0.6)] mb-6">Real-time activity feed</p>

      {/* Activity cards list */}
      <div className="space-y-3 mb-6">
        {activities.map((activity, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)] transition-all cursor-pointer group"
          >
            {/* Left side: Icon and label */}
            <div className="flex items-center gap-3 flex-1">
              {/* Icon badge with custom color */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: `${activity.color}15`, // 15 = ~8% opacity
                  border: `1px solid ${activity.color}30`, // 30 = ~19% opacity
                }}
              >
                <div style={{ color: activity.color }}>{activity.icon}</div>
              </div>
              {/* Activity label and timestamp */}
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{activity.label}</p>
                {activity.time && <p className="text-xs text-[rgba(255,255,255,0.5)]">{activity.time}</p>}
              </div>
            </div>
            {/* Right side: Activity count */}
            <span className="text-2xl font-bold ml-3" style={{ color: activity.color }}>
              {activity.count}
            </span>
          </div>
        ))}
      </div>

      {/* Total actions summary footer */}
      <div className="pt-4 border-t border-[rgba(255,255,255,0.1)]">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[rgba(255,255,255,0.7)]">Total Actions</span>
          <span className="text-3xl font-bold text-white">{totalActions}</span>
        </div>
      </div>
    </NavigationGlassCard>
  )
}
