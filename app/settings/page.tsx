"use client"

import { NavigationGlassCard } from "@/components/NavigationGlassCard"
import { Toast } from "@/components/Toast"
import { Sparkles, ArrowLeft, Bell, Shield, Zap } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

/**
 * Settings page with interactive toggles and preferences
 */
export default function SettingsPage() {
  const router = useRouter()
  const [toast, setToast] = useState<string | null>(null)

  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [autoApply, setAutoApply] = useState(false)
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>(["Remote", "Hybrid"])

  const handleSave = () => {
    setToast("Settings saved successfully!")
  }

  const toggleJobType = (type: string) => {
    setSelectedJobTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  return (
    <div className="min-h-screen">
      {/* Fixed Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-3 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <NavigationGlassCard className="px-4 md:px-6 py-2">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push("/")}
                  className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors"
                  aria-label="Back to dashboard"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#C77DFF] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </div>
                <span className="text-sm md:text-base font-bold text-white">Settings</span>
              </div>
            </div>
          </NavigationGlassCard>
        </div>
      </nav>

      {/* Main content */}
      <div className="pt-20 md:pt-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-6 pb-12">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold text-white">Settings</h1>
            <p className="text-[rgba(255,255,255,0.6)]">Manage your AURA Agent preferences</p>
          </div>

          {/* Notifications Settings */}
          <NavigationGlassCard className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-5 h-5 text-[#00D4FF]" />
              <h2 className="text-lg font-semibold text-white">Notifications</h2>
            </div>
            <div className="space-y-4">
              {/* Email notifications toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Email Notifications</p>
                  <p className="text-sm text-[rgba(255,255,255,0.5)]">Receive job alerts via email</p>
                </div>
                <button
                  onClick={() => setEmailNotifications(!emailNotifications)}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    emailNotifications ? "bg-[#00D4FF]" : "bg-[rgba(255,255,255,0.2)]"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      emailNotifications ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Push notifications toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Push Notifications</p>
                  <p className="text-sm text-[rgba(255,255,255,0.5)]">Get instant updates</p>
                </div>
                <button
                  onClick={() => setPushNotifications(!pushNotifications)}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    pushNotifications ? "bg-[#00D4FF]" : "bg-[rgba(255,255,255,0.2)]"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      pushNotifications ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </NavigationGlassCard>

          {/* Agent Automation Settings */}
          <NavigationGlassCard className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-5 h-5 text-[#00D4FF]" />
              <h2 className="text-lg font-semibold text-white">Automation</h2>
            </div>
            <div className="space-y-4">
              {/* Auto-apply toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Auto-Apply</p>
                  <p className="text-sm text-[rgba(255,255,255,0.5)]">Automatically apply to matching jobs</p>
                </div>
                <button
                  onClick={() => setAutoApply(!autoApply)}
                  className={`relative w-12 h-6 rounded-full transition-all ${
                    autoApply ? "bg-[#C77DFF]" : "bg-[rgba(255,255,255,0.2)]"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                      autoApply ? "translate-x-6" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </NavigationGlassCard>

          {/* Job Preferences */}
          <NavigationGlassCard className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-[#00D4FF]" />
              <h2 className="text-lg font-semibold text-white">Job Preferences</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[rgba(255,255,255,0.7)] mb-2 block">Job Type</label>
                <div className="flex flex-wrap gap-2">
                  {["Remote", "Hybrid", "On-site"].map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleJobType(type)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedJobTypes.includes(type)
                          ? "bg-[rgba(0,212,255,0.15)] border border-[rgba(0,212,255,0.4)] text-[#00D4FF] shadow-[0_0_15px_rgba(0,212,255,0.2)]"
                          : "bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.6)] hover:text-white hover:border-[rgba(255,255,255,0.3)]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </NavigationGlassCard>

          {/* Save button */}
          <button
            onClick={handleSave}
            className="w-full px-6 py-3 rounded-xl bg-[rgba(0,212,255,0.15)] border border-[rgba(0,212,255,0.4)] text-[#00D4FF] font-semibold hover:bg-[rgba(0,212,255,0.25)] hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Toast notification */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
