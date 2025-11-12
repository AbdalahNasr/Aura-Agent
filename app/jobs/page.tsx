"use client"

import { NavigationGlassCard } from "@/components/NavigationGlassCard"
import { JobOpportunityCard } from "@/components/JobOpportunityCard"
import { JobDetailsDrawer } from "@/components/JobDetailsDrawer"
import { Toast } from "@/components/Toast"
import { Sparkles, ArrowLeft, Briefcase } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

/**
 * Jobs Page - Full listing of all available job opportunities
 * Similar to the main feed but focused on browsing all jobs
 */
export default function JobsPage() {
  const router = useRouter()
  const [selectedJob, setSelectedJob] = useState<any>(null)
  const [toast, setToast] = useState<string | null>(null)

  // Auth protection
  useEffect(() => {
    const isAuthed = localStorage.getItem("isAuthed") === "true"
    if (!isAuthed) {
      router.push("/login")
    }
  }, [router])

  // Mock job listings
  const allJobs = [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp AI",
      location: "Remote (US)",
      salary: "$140k - $180k",
      stack: ["React", "TypeScript", "Next.js"],
      match: 94,
      description: "We're looking for an experienced frontend developer to join our growing team.",
    },
    {
      title: "Full Stack Engineer",
      company: "DataVerse Inc",
      location: "Remote (Global)",
      salary: "$120k - $160k",
      stack: ["NestJS", "React", "PostgreSQL"],
      match: 88,
      description: "Join our full-stack team to build scalable data visualization platforms.",
    },
    {
      title: "React Native Developer",
      company: "MobileFirst Labs",
      location: "Remote (EU)",
      salary: "$100k - $130k",
      stack: ["React Native", "TypeScript", "Firebase"],
      match: 76,
      description: "Help us build beautiful mobile experiences for millions of users.",
    },
    {
      title: "Lead Frontend Architect",
      company: "CloudScale Solutions",
      location: "Remote (Worldwide)",
      salary: "$160k - $200k",
      stack: ["React", "Next.js", "Architecture"],
      match: 91,
      description: "Lead our frontend architecture initiatives and mentor a team of talented developers.",
    },
    {
      title: "Backend Engineer",
      company: "API Masters",
      location: "Remote (US)",
      salary: "$130k - $170k",
      stack: ["NestJS", "Node.js", "GraphQL"],
      match: 82,
      description: "Design and implement scalable backend services using modern Node.js frameworks.",
    },
    {
      title: "Frontend UI Engineer",
      company: "DesignTech Studio",
      location: "Remote (US/CA)",
      salary: "$110k - $150k",
      stack: ["React", "CSS", "Figma"],
      match: 85,
      description: "Transform beautiful designs into pixel-perfect user interfaces.",
    },
  ]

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
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#00D4FF]" />
                <span className="text-sm md:text-base font-bold text-white">All Jobs</span>
              </div>
            </div>
          </NavigationGlassCard>
        </div>
      </nav>

      {/* Main content */}
      <div className="pt-20 md:pt-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-12">
          <div className="space-y-2 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-white">All Job Opportunities</h1>
            <p className="text-[rgba(255,255,255,0.6)]">
              Browse through {allJobs.length} available positions matched to your profile
            </p>
          </div>

          {/* Job grid */}
          <div className="grid gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {allJobs.map((job, i) => (
              <div
                key={i}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <JobOpportunityCard {...job} onViewDetails={() => setSelectedJob(job)} />
              </div>
            ))}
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
