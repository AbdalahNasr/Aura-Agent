"use client"

import { NavigationGlassCard } from "@/components/NavigationGlassCard"
import { JobOpportunityCard } from "@/components/JobOpportunityCard"
import { Sparkles, ArrowLeft, Bookmark, Send, X, FileText } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

/**
 * Saved Jobs page with tabs for Saved and Applied jobs
 * Includes job lists with remove and notes actions
 */
export default function SavedPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"saved" | "applied">("saved")

  useEffect(() => {
    const isAuthed = localStorage.getItem("isAuthed") === "true"
    if (!isAuthed) {
      router.push("/login")
    }
  }, [router])

  // Mock saved jobs
  const savedJobs = [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp AI",
      location: "Remote (US)",
      salary: "$140k - $180k",
      stack: ["React", "TypeScript", "Next.js"],
      match: 94,
    },
    {
      title: "Lead Frontend Architect",
      company: "CloudScale Solutions",
      location: "Remote (Worldwide)",
      salary: "$160k - $200k",
      stack: ["React", "Next.js", "Architecture"],
      match: 91,
    },
  ]

  // Mock applied jobs
  const appliedJobs = [
    {
      title: "Full Stack Engineer",
      company: "DataVerse Inc",
      location: "Remote (Global)",
      salary: "$120k - $160k",
      stack: ["NestJS", "React", "PostgreSQL"],
      match: 88,
    },
  ]

  const currentJobs = activeTab === "saved" ? savedJobs : appliedJobs

  return (
    <div className="min-h-screen">
      {/* Fixed Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-3 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <NavigationGlassCard className="px-4 md:px-6 py-2">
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
              <span className="text-sm md:text-base font-bold text-white">Saved Jobs</span>
            </div>
          </NavigationGlassCard>
        </div>
      </nav>

      {/* Main content */}
      <div className="pt-20 md:pt-24">
        <div className="max-w-5xl mx-auto px-4 md:px-6 pb-12">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab("saved")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === "saved"
                  ? "bg-[rgba(0,212,255,0.15)] border border-[rgba(0,212,255,0.4)] text-[#00D4FF] shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                  : "bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-[rgba(255,255,255,0.6)] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4" />
                <span>Saved ({savedJobs.length})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("applied")}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === "applied"
                  ? "bg-[rgba(199,125,255,0.15)] border border-[rgba(199,125,255,0.4)] text-[#C77DFF] shadow-[0_0_20px_rgba(199,125,255,0.3)]"
                  : "bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-[rgba(255,255,255,0.6)] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                <span>Applied ({appliedJobs.length})</span>
              </div>
            </button>
          </div>

          {/* Job list or empty state */}
          {currentJobs.length > 0 ? (
            <div className="grid gap-4 md:gap-6 sm:grid-cols-2">
              {currentJobs.map((job, i) => (
                <div key={i} className="relative group">
                  <JobOpportunityCard {...job} onViewDetails={() => {}} />

                  {/* Row actions overlay */}
                  <div className="absolute inset-0 bg-[rgba(10,10,30,0.95)] backdrop-blur-sm rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button className="px-4 py-2 rounded-lg bg-[rgba(255,59,48,0.15)] border border-[rgba(255,59,48,0.4)] text-[#FF3B30] hover:bg-[rgba(255,59,48,0.25)] transition-all flex items-center gap-2">
                      <X className="w-4 h-4" />
                      <span className="text-sm font-semibold">Remove</span>
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-[rgba(0,212,255,0.15)] border border-[rgba(0,212,255,0.4)] text-[#00D4FF] hover:bg-[rgba(0,212,255,0.25)] transition-all flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span className="text-sm font-semibold">Notes</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <NavigationGlassCard className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[rgba(255,255,255,0.05)] flex items-center justify-center">
                {activeTab === "saved" ? (
                  <Bookmark className="w-8 h-8 text-[rgba(255,255,255,0.3)]" />
                ) : (
                  <Send className="w-8 h-8 text-[rgba(255,255,255,0.3)]" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                No {activeTab === "saved" ? "saved" : "applied"} jobs yet
              </h3>
              <p className="text-[rgba(255,255,255,0.5)]">
                {activeTab === "saved"
                  ? "Save jobs you're interested in to review them later"
                  : "Applications you submit will appear here"}
              </p>
            </NavigationGlassCard>
          )}
        </div>
      </div>
    </div>
  )
}
