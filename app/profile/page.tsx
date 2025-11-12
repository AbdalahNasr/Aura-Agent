"use client"

import { NavigationGlassCard } from "@/components/NavigationGlassCard"
import { Sparkles, ArrowLeft, User, Link2, Settings, Edit, Plus, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

/**
 * Profile page displaying user information and preferences
 * Includes About, Links, and Preferences sections with edit functionality
 */
export default function ProfilePage() {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [links, setLinks] = useState([
    { label: "LinkedIn", url: "https://linkedin.com/in/alexmorgan" },
    { label: "Portfolio", url: "https://alexmorgan.dev" },
  ])

  useEffect(() => {
    const isAuthed = localStorage.getItem("isAuthed") === "true"
    if (!isAuthed) {
      router.push("/login")
    }
  }, [router])

  const addNewLink = () => {
    setLinks([...links, { label: "", url: "" }])
  }

  const removeLink = (index: number) => {
    setLinks(links.filter((_, i) => i !== index))
  }

  const updateLink = (index: number, field: "label" | "url", value: string) => {
    const newLinks = [...links]
    newLinks[index][field] = value
    setLinks(newLinks)
  }

  return (
    <div className="min-h-screen">
      {/* Fixed Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-3 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <NavigationGlassCard className="px-4 md:px-6 py-2">
            <div className="flex items-center justify-between gap-4">
              {/* Left side: Back button, logo, and breadcrumb */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push("/")}
                  className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors"
                  aria-label="Back to dashboard"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#C77DFF] flex items-center justify-center shrink-0 hover:opacity-80 transition-opacity"
                >
                  <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
                </button>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[rgba(255,255,255,0.5)]">Dashboard</span>
                  <span className="text-[rgba(255,255,255,0.3)]">/</span>
                  <span className="text-white font-semibold">Profile</span>
                </div>
              </div>

              {/* Right side: Edit button */}
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] hover:bg-[rgba(0,212,255,0.2)] transition-all text-sm"
              >
                <Edit className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{isEditing ? "Done" : "Edit"}</span>
              </button>
            </div>
          </NavigationGlassCard>
        </div>
      </nav>

      {/* Main content */}
      <div className="pt-20 md:pt-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-6 pb-12">
          {/* Profile header */}
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold text-white">Your Profile</h1>
            <p className="text-[rgba(255,255,255,0.6)]">Manage your personal information and preferences</p>
          </div>

          {/* About section */}
          <NavigationGlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <User className="w-5 h-5 text-[#00D4FF]" />
              <h2 className="text-lg font-semibold text-white">About</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[rgba(255,255,255,0.5)] mb-1 block">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue="Alex Morgan"
                    className="w-full px-4 py-2 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-white focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                ) : (
                  <p className="text-white">Alex Morgan</p>
                )}
              </div>
              <div>
                <label className="text-sm text-[rgba(255,255,255,0.5)] mb-1 block">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    defaultValue="alex.morgan@example.com"
                    className="w-full px-4 py-2 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-white focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                ) : (
                  <p className="text-white">alex.morgan@example.com</p>
                )}
              </div>
            </div>
          </NavigationGlassCard>

          {/* Links section */}
          <NavigationGlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Link2 className="w-5 h-5 text-[#00D4FF]" />
                <h2 className="text-lg font-semibold text-white">Links</h2>
              </div>
              {/* Add new link button - only visible in edit mode */}
              {isEditing && (
                <button
                  onClick={addNewLink}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] hover:bg-[rgba(0,212,255,0.2)] transition-all text-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Link</span>
                </button>
              )}
            </div>
            <div className="space-y-4">
              {links.map((link, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-[rgba(255,255,255,0.5)]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) => updateLink(index, "label", e.target.value)}
                          placeholder="Label (e.g. LinkedIn)"
                          className="px-3 py-1 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-white text-sm focus:outline-none focus:border-[#00D4FF] transition-colors"
                        />
                      ) : (
                        link.label
                      )}
                    </label>
                    {/* Delete button - only visible in edit mode */}
                    {isEditing && (
                      <button
                        onClick={() => removeLink(index)}
                        className="text-[rgba(255,255,255,0.4)] hover:text-[#C77DFF] transition-colors"
                        aria-label="Remove link"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  {isEditing ? (
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => updateLink(index, "url", e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-2 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-white focus:outline-none focus:border-[#00D4FF] transition-colors"
                    />
                  ) : (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00D4FF] hover:underline block"
                    >
                      {link.url}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </NavigationGlassCard>

          {/* Preferences section */}
          <NavigationGlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-5 h-5 text-[#00D4FF]" />
              <h2 className="text-lg font-semibold text-white">Preferences</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[rgba(255,255,255,0.5)] mb-1 block">Job Type</label>
                <div className="flex flex-wrap gap-2">
                  {["Remote", "Hybrid", "On-site"].map((type) => (
                    <button
                      key={type}
                      className="px-4 py-2 rounded-lg bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] text-sm"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm text-[rgba(255,255,255,0.5)] mb-1 block">Salary Range</label>
                <p className="text-white">$120k - $180k</p>
              </div>
            </div>
          </NavigationGlassCard>
        </div>
      </div>
    </div>
  )
}
