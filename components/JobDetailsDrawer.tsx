"use client"

import { X, MapPin, DollarSign, Building2, TrendingUp, Bookmark, Send, SkipForward, ExternalLink } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

/**
 * Job data interface for the details drawer
 */
interface Job {
  title: string
  company: string
  location: string
  salary?: string
  stack: string[]
  match: number
  description?: string
}

/**
 * Props interface for JobDetailsDrawer component
 */
interface JobDetailsDrawerProps {
  job: Job | null // The job to display, null if drawer is closed
  onClose: () => void // Callback to close the drawer
  onToast: (message: string) => void // Callback to show a toast message
}

/**
 * JobDetailsDrawer - A right-side sliding drawer that displays detailed job information
 *
 * Features:
 * - Glassmorphism design consistent with the rest of the app
 * - Slides in from the right with smooth animation
 * - Action buttons: Save, Apply, Skip
 * - Full job details including description, tech stack, and match percentage
 * - Closes on ESC key press or clicking the close button
 * - Backdrop overlay that closes drawer when clicked
 */
export function JobDetailsDrawer({ job, onClose, onToast }: JobDetailsDrawerProps) {
  // State for Apply note textarea
  const [showApplyNote, setShowApplyNote] = useState(false)
  const [applyNote, setApplyNote] = useState("")
  const router = useRouter()

  // Handle ESC key press to close drawer
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && job) {
        onClose()
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [job, onClose])

  // Don't render anything if no job is selected
  if (!job) return null

  // Determine colors based on match percentage
  const matchColor = job.match >= 90 ? "#00D4FF" : job.match >= 80 ? "#C77DFF" : "#7C3AED"

  // Action handlers
  const handleSave = () => {
    onToast(`${job.title} saved to your list!`)
    onClose()
  }

  const handleApply = () => {
    if (showApplyNote && applyNote.trim()) {
      onToast(`Application submitted for ${job.title}!`)
      setApplyNote("")
      setShowApplyNote(false)
      onClose()
    } else if (!showApplyNote) {
      setShowApplyNote(true)
    }
  }

  const handleSkip = () => {
    onToast(`${job.title} skipped`)
    onClose()
  }

  return (
    <>
      {/* Backdrop overlay - closes drawer when clicked */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] lg:w-[600px] z-50 animate-in slide-in-from-right duration-300">
        {/* Glass container */}
        <div className="h-full backdrop-blur-xl bg-[rgba(10,10,30,0.95)] border-l border-[rgba(255,255,255,0.1)] shadow-2xl flex flex-col">
          {/* Header with close button */}
          <div className="flex items-center justify-between p-6 border-b border-[rgba(255,255,255,0.1)]">
            <h2 className="text-xl font-bold text-white">Job Details</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] hover:bg-[rgba(0,212,255,0.1)] transition-all"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable content area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Job header with match badge */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-bold text-white leading-tight flex-1">{job.title}</h3>

                {/* Match percentage badge */}
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-xl shrink-0"
                  style={{
                    backgroundColor: `${matchColor}20`,
                    border: `1px solid ${matchColor}40`,
                  }}
                >
                  <TrendingUp className="w-5 h-5" style={{ color: matchColor }} />
                  <span className="text-lg font-bold" style={{ color: matchColor }}>
                    {job.match}%
                  </span>
                </div>
              </div>

              {/* Company info */}
              <div className="flex items-center gap-2 text-[rgba(255,255,255,0.8)]">
                <Building2 className="w-5 h-5" />
                <span className="text-lg">{job.company}</span>
              </div>

              {/* Location and salary */}
              <div className="flex flex-wrap gap-4 text-[rgba(255,255,255,0.7)]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                {job.salary && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Tech stack section */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {job.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 text-sm rounded-xl border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.08)] text-white font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Description section */}
            {job.description && (
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[rgba(255,255,255,0.7)] uppercase tracking-wider">
                  Description
                </h4>
                <p className="text-[rgba(255,255,255,0.8)] leading-relaxed">{job.description}</p>
              </div>
            )}

            {/* Open in Jobs Page button */}
            <button
              onClick={() => router.push("/jobs")}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.7)] hover:bg-[rgba(255,255,255,0.1)] hover:text-white transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="font-medium">Open in Jobs Page</span>
            </button>
          </div>

          {/* Action buttons footer */}
          <div className="p-6 border-t border-[rgba(255,255,255,0.1)] space-y-3">
            {showApplyNote && (
              <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
                <label className="text-sm text-[rgba(255,255,255,0.7)]">Add a note (optional)</label>
                <textarea
                  value={applyNote}
                  onChange={(e) => setApplyNote(e.target.value)}
                  placeholder="Why are you interested in this role?"
                  className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-white placeholder:text-[rgba(255,255,255,0.4)] resize-none focus:outline-none focus:border-[#00D4FF] transition-colors"
                  rows={3}
                  autoFocus
                />
              </div>
            )}

            {/* Primary actions: Save and Apply */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleSave}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[rgba(199,125,255,0.15)] border border-[rgba(199,125,255,0.4)] text-[#C77DFF] font-semibold hover:bg-[rgba(199,125,255,0.25)] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(199,125,255,0.4)] transition-all"
              >
                <Bookmark className="w-4 h-4" />
                <span>Save</span>
              </button>

              <button
                onClick={handleApply}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[rgba(0,212,255,0.15)] border border-[rgba(0,212,255,0.4)] text-[#00D4FF] font-semibold hover:bg-[rgba(0,212,255,0.25)] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all"
              >
                <Send className="w-4 h-4" />
                <span>{showApplyNote ? "Submit" : "Apply"}</span>
              </button>
            </div>

            <button
              onClick={handleSkip}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.7)] font-semibold hover:bg-[rgba(255,255,255,0.1)] hover:text-white transition-all"
            >
              <SkipForward className="w-4 h-4" />
              <span>Skip</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
