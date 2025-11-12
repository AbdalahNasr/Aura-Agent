"use client"

import { NavigationGlassCard } from "@/components/NavigationGlassCard"
import { CircularStatIndicator } from "@/components/CircularStatIndicator"
import { JobOpportunityCard } from "@/components/JobOpportunityCard"
import { SearchFiltersBar } from "@/components/SearchFiltersBar"
import { ActivityFeedPanel } from "@/components/ActivityFeedPanel"
import { WeeklyAnalyticsChart } from "@/components/WeeklyAnalyticsChart"
import { JobDetailsDrawer } from "@/components/JobDetailsDrawer"
import { Toast } from "@/components/Toast"
import { Sparkles, Pause, Play, Search, Settings, Bell, User, X, Send, TrendingUp, FileText } from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"

/**
 * Job data interface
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
 * Main dashboard page for the AURA Job Agent application
 * Displays job search automation status, analytics, and job feed
 */
export default function Home() {
  // State management for agent running status and search visibility
  const [isAgentRunning, setIsAgentRunning] = useState(true)
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const router = useRouter()
  const notificationsRef = useRef<HTMLDivElement>(null)
  const profileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Check if user is authenticated
    const isAuthed = localStorage.getItem("isAuthed") === "true"
    if (!isAuthed) {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchBarVisible(false)
        setIsNotificationsOpen(false)
        setIsProfileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false)
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false)
      }
    }
    if (isNotificationsOpen || isProfileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isNotificationsOpen, isProfileMenuOpen])

  // Mock job listings data - in production this would come from an API
  const jobListings: Job[] = [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp AI",
      location: "Remote (US)",
      salary: "$140k - $180k",
      stack: ["React", "TypeScript", "Next.js"],
      match: 94,
      description:
        "We're looking for an experienced frontend developer to join our growing team. You'll be working on cutting-edge AI-powered applications using the latest React ecosystem technologies.",
    },
    {
      title: "Full Stack Engineer",
      company: "DataVerse Inc",
      location: "Remote (Global)",
      salary: "$120k - $160k",
      stack: ["NestJS", "React", "PostgreSQL"],
      match: 88,
      description:
        "Join our full-stack team to build scalable data visualization platforms. You'll work with modern technologies and contribute to all layers of our application stack.",
    },
    {
      title: "React Native Developer",
      company: "MobileFirst Labs",
      location: "Remote (EU)",
      salary: "$100k - $130k",
      stack: ["React Native", "TypeScript", "Firebase"],
      match: 76,
      description:
        "Help us build beautiful mobile experiences for millions of users. We're looking for a React Native expert who can create performant, accessible mobile applications.",
    },
    {
      title: "Lead Frontend Architect",
      company: "CloudScale Solutions",
      location: "Remote (Worldwide)",
      salary: "$160k - $200k",
      stack: ["React", "Next.js", "Architecture"],
      match: 91,
      description:
        "Lead our frontend architecture initiatives and mentor a team of talented developers. You'll define technical standards and drive innovation across our product suite.",
    },
    {
      title: "Backend Engineer",
      company: "API Masters",
      location: "Remote (US)",
      salary: "$130k - $170k",
      stack: ["NestJS", "Node.js", "GraphQL"],
      match: 82,
      description:
        "Design and implement scalable backend services using modern Node.js frameworks. You'll work on high-performance APIs that power enterprise applications.",
    },
    {
      title: "Frontend UI Engineer",
      company: "DesignTech Studio",
      location: "Remote (US/CA)",
      salary: "$110k - $150k",
      stack: ["React", "CSS", "Figma"],
      match: 85,
      description:
        "Transform beautiful designs into pixel-perfect user interfaces. We're looking for someone who bridges the gap between design and development with attention to detail.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Fixed Navigation Bar - stays at top of viewport */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-3 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <NavigationGlassCard className="px-4 md:px-6 py-2">
            {!isSearchBarVisible ? (
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => router.push("/")}
                  className="flex items-center gap-2 md:gap-3 hover:opacity-80 transition-opacity"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#C77DFF] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </div>
                  <span className="text-sm md:text-base font-bold text-white">AURA Agent</span>
                </button>

                {/* Right side: Action icons */}
                <div className="flex items-center gap-1">
                  {/* Search icon - opens search bar when clicked */}
                  <button
                    onClick={() => setIsSearchBarVisible(true)}
                    className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors"
                    aria-label="Open search"
                  >
                    <Search className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => router.push("/settings")}
                    className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors"
                    aria-label="Settings"
                  >
                    <Settings className="w-4 h-4" />
                  </button>

                  <div className="relative" ref={notificationsRef}>
                    <button
                      onClick={() => {
                        setIsNotificationsOpen(!isNotificationsOpen)
                        setIsProfileMenuOpen(false)
                      }}
                      className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors"
                      aria-label="Notifications"
                    >
                      <Bell className="w-4 h-4" />
                    </button>

                    {isNotificationsOpen && (
                      <div className="absolute right-0 top-12 w-80 backdrop-blur-[20px] bg-[rgba(10,12,14,0.6)] border border-[rgba(255,255,255,0.12)] rounded-xl shadow-[0_0_40px_rgba(0,212,255,0.15)] hover:shadow-[0_0_60px_rgba(0,212,255,0.25)] transition-shadow duration-300 overflow-hidden animate-in fade-in slide-in-from-top-2">
                        {/* Header */}
                        <div className="px-4 py-3 border-b border-[rgba(255,255,255,0.1)]">
                          <h3 className="text-sm font-semibold text-white">Notifications</h3>
                        </div>

                        {/* Notification items */}
                        <div className="divide-y divide-[rgba(255,255,255,0.05)]">
                          {/* Notification 1 */}
                          <div className="px-3 py-3 hover:bg-[rgba(0,212,255,0.08)] transition-colors cursor-pointer">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#0099CC] flex items-center justify-center shrink-0">
                                <FileText className="w-4 h-4 text-white" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-white font-medium">Job shortlist ready</p>
                                <p className="text-xs text-[rgba(255,255,255,0.5)] mt-0.5">
                                  5 new opportunities match your profile
                                </p>
                                <p className="text-xs text-[#00D4FF] mt-1">2 min ago</p>
                              </div>
                            </div>
                          </div>

                          {/* Notification 2 */}
                          <div className="px-3 py-3 hover:bg-[rgba(0,212,255,0.08)] transition-colors cursor-pointer">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C77DFF] to-[#9945FF] flex items-center justify-center shrink-0">
                                <TrendingUp className="w-4 h-4 text-white" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-white font-medium">2 new matches found</p>
                                <p className="text-xs text-[rgba(255,255,255,0.5)] mt-0.5">
                                  Senior roles with 90%+ match score
                                </p>
                                <p className="text-xs text-[#00D4FF] mt-1">15 min ago</p>
                              </div>
                            </div>
                          </div>

                          {/* Notification 3 */}
                          <div className="px-3 py-3 hover:bg-[rgba(0,212,255,0.08)] transition-colors cursor-pointer">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#C77DFF] flex items-center justify-center shrink-0">
                                <Send className="w-4 h-4 text-white" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-white font-medium">Daily report sent</p>
                                <p className="text-xs text-[rgba(255,255,255,0.4)] mt-0.5">
                                  12 applications submitted successfully
                                </p>
                                <p className="text-xs text-[#00D4FF] mt-1">1 hr ago</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="relative" ref={profileMenuRef}>
                    <button
                      onClick={() => {
                        setIsProfileMenuOpen(!isProfileMenuOpen)
                        setIsNotificationsOpen(false)
                      }}
                      className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors"
                      aria-label="User profile"
                    >
                      <User className="w-4 h-4" />
                    </button>

                    {isProfileMenuOpen && (
                      <div className="absolute right-0 top-12 w-56 backdrop-blur-[20px] bg-[rgba(10,12,14,0.6)] border border-[rgba(255,255,255,0.12)] rounded-xl shadow-[0_0_40px_rgba(0,212,255,0.15)] hover:shadow-[0_0_60px_rgba(0,212,255,0.25)] transition-shadow duration-300 overflow-hidden animate-in fade-in slide-in-from-top-2">
                        <div className="py-2">
                          {/* View Profile option */}
                          <button
                            onClick={() => {
                              router.push("/profile")
                              setIsProfileMenuOpen(false)
                            }}
                            className="w-full px-3 py-2.5 text-left text-sm text-white hover:bg-[rgba(0,212,255,0.1)] transition-colors flex items-center gap-3"
                          >
                            <User className="w-4 h-4 text-[#00D4FF]" />
                            <span>View Profile</span>
                          </button>

                          {/* Saved Jobs option */}
                          <button
                            onClick={() => {
                              router.push("/saved")
                              setIsProfileMenuOpen(false)
                            }}
                            className="w-full px-3 py-2.5 text-left text-sm text-white hover:bg-[rgba(0,212,255,0.1)] transition-colors flex items-center gap-3"
                          >
                            <FileText className="w-4 h-4 text-[#00D4FF]" />
                            <span>Saved Jobs</span>
                          </button>

                          {/* Divider */}
                          <div className="h-px bg-[rgba(255,255,255,0.1)] my-2" />

                          <button
                            onClick={() => {
                              localStorage.removeItem("isAuthed")
                              router.push("/login")
                            }}
                            className="w-full px-3 py-2.5 text-left text-sm text-[rgba(255,255,255,0.7)] hover:bg-[rgba(199,125,255,0.1)] hover:text-[#C77DFF] transition-colors flex items-center gap-3"
                          >
                            <X className="w-4 h-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or skills..."
                  autoFocus
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-[rgba(255,255,255,0.4)] text-sm md:text-base"
                />
                <button
                  onClick={() => setIsSearchBarVisible(false)}
                  className="w-8 h-8 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-[#00D4FF] transition-colors shrink-0"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </NavigationGlassCard>
        </div>
      </nav>

      {/* Main content area - with top padding to account for fixed nav */}
      <div className="pt-20 md:pt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-6 md:space-y-8 pb-12 md:pb-16">
          {/* Hero Section - Agent Status and Statistics */}
          <section className="space-y-4 md:space-y-6">
            {/* Agent status card with pause button */}
            <NavigationGlassCard className="px-4 md:px-8 py-4 md:py-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
                {/* Left side: Logo, title, and stats */}
                <div className="flex items-start md:items-center gap-3 md:gap-4 w-full md:w-auto">
                  {/* AURA Agent logo */}
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#C77DFF] flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  {/* Status text */}
                  <div className="flex-1">
                    <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight">
                      AURA Job Agent is Working
                    </h1>
                    <p className="text-xs md:text-sm text-[rgba(255,255,255,0.6)] mt-1">
                      AI-powered automation scanning <span className="text-[#00D4FF] font-semibold">2,847</span>{" "}
                      opportunities today
                    </p>
                  </div>
                </div>

                {/* Right side: Pause/Start button */}
                <button
                  onClick={() => setIsAgentRunning(!isAgentRunning)}
                  className={`w-full md:w-auto flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-lg md:rounded-xl backdrop-blur-sm group shrink-0 transition-all ${
                    isAgentRunning
                      ? "bg-[rgba(199,125,255,0.1)] border border-[rgba(199,125,255,0.3)] text-[#C77DFF] hover:bg-[rgba(199,125,255,0.2)] hover:border-[rgba(199,125,255,0.5)]"
                      : "bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] hover:bg-[rgba(0,212,255,0.2)] hover:border-[rgba(0,212,255,0.5)]"
                  }`}
                >
                  {isAgentRunning ? (
                    <>
                      <Pause className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-semibold">Pause Agent</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-semibold">Start Agent</span>
                    </>
                  )}
                </button>
              </div>
            </NavigationGlassCard>

            {/* Circular statistics indicators */}
            <div className="flex justify-center gap-6 md:gap-8 flex-wrap">
              <CircularStatIndicator label="Active Searches" value={47} change={8} color="#00D4FF" />
              <CircularStatIndicator label="Applications Today" value={12} change={3} color="#C77DFF" />
            </div>
          </section>

          {/* Search filters and tech stack selector */}
          <SearchFiltersBar />

          {/* Main content grid: Job feed and activity panel */}
          <div className="grid lg:grid-cols-12 gap-6 md:gap-8 mt-8">
            {/* Left column: Job feed (8 columns on large screens) */}
            <div className="lg:col-span-8 space-y-4 md:space-y-6">
              {/* Section header */}
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Smart Feed</h2>
                <p className="text-sm md:text-base text-[rgba(255,255,255,0.7)]">
                  Jobs curated based on your preferences and skills
                </p>
              </div>

              {/* Job cards grid - responsive 1 or 2 columns */}
              <div className="grid gap-4 md:gap-6 sm:grid-cols-2">
                {jobListings.map((job, i) => (
                  <div
                    key={i}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <JobOpportunityCard {...job} onViewDetails={() => setSelectedJob(job)} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Activity feed panel (4 columns on large screens) */}
            <div className="lg:col-span-4">
              <ActivityFeedPanel />
            </div>
          </div>
        </div>

        {/* Analytics section - spans full width below main content */}
        <div className="w-full px-4 md:px-6 pb-12 md:pb-16">
          <div className="max-w-7xl mx-auto">
            <WeeklyAnalyticsChart />
          </div>
        </div>
      </div>

      {/* Job details drawer */}
      <JobDetailsDrawer job={selectedJob} onClose={() => setSelectedJob(null)} onToast={setToast} />

      {/* Toast notifications */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
