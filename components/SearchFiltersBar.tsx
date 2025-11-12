"use client"

import { Search, Code2, ChevronDown } from "lucide-react"
import { NavigationGlassCard } from "./NavigationGlassCard"
import { useState, useRef, useEffect } from "react"

/**
 * SearchFiltersBar - Job search filters with text input, dropdowns, and tech stack tags
 *
 * Features:
 * - Full-width search input with icon
 * - Job type dropdown filter (All Types, Full-time, etc.)
 * - Salary range dropdown filter
 * - Tech stack filter tags
 * - Glass morphism design with hover effects
 * - Fully responsive layout
 *
 * Used for: Filtering job listings in the main feed
 */
export function SearchFiltersBar() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isJobTypeOpen, setIsJobTypeOpen] = useState(false)
  const [isSalaryOpen, setIsSalaryOpen] = useState(false)
  const [selectedJobType, setSelectedJobType] = useState("All Types")
  const [selectedSalary, setSelectedSalary] = useState("Any Salary")

  const jobTypeRef = useRef<HTMLDivElement>(null)
  const salaryRef = useRef<HTMLDivElement>(null)

  const techStack = ["React", "Next.js", "NestJS", "TypeScript", "Node.js"]

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (jobTypeRef.current && !jobTypeRef.current.contains(e.target as Node)) {
        setIsJobTypeOpen(false)
      }
      if (salaryRef.current && !salaryRef.current.contains(e.target as Node)) {
        setIsSalaryOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsJobTypeOpen(false)
        setIsSalaryOpen(false)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  return (
    <NavigationGlassCard className="p-4">
      {/* Top row: Search input and dropdown filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
        {/* Search input with icon */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgba(255,255,255,0.4)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Remote Roles..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white placeholder:text-[rgba(255,255,255,0.4)] focus:outline-none focus:border-[#00D4FF] focus:bg-[rgba(255,255,255,0.08)] transition-all"
          />
        </div>

        {/* Filter dropdowns container */}
        <div className="flex items-center gap-2">
          <div className="relative" ref={jobTypeRef}>
            <button
              onClick={() => {
                setIsJobTypeOpen(!isJobTypeOpen)
                setIsSalaryOpen(false)
              }}
              className="px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-sm hover:bg-[rgba(255,255,255,0.08)] transition-all flex items-center gap-2"
            >
              <span>{selectedJobType}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {isJobTypeOpen && (
              <div className="absolute top-full mt-2 right-0 w-40 backdrop-blur-[20px] bg-[rgba(10,12,14,0.6)] border border-[rgba(255,255,255,0.12)] rounded-xl shadow-[0_0_40px_rgba(0,212,255,0.15)] hover:shadow-[0_0_60px_rgba(0,212,255,0.25)] transition-shadow duration-300 overflow-hidden z-10">
                {["All Types", "Full-time", "Contract", "Part-time"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSelectedJobType(type)
                      setIsJobTypeOpen(false)
                    }}
                    className="w-full px-3 py-2.5 text-left text-sm text-white hover:bg-[rgba(0,212,255,0.1)] transition-colors"
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative" ref={salaryRef}>
            <button
              onClick={() => {
                setIsSalaryOpen(!isSalaryOpen)
                setIsJobTypeOpen(false)
              }}
              className="px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-sm hover:bg-[rgba(255,255,255,0.08)] transition-all flex items-center gap-2"
            >
              <span>{selectedSalary}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {isSalaryOpen && (
              <div className="absolute top-full mt-2 right-0 w-40 backdrop-blur-[20px] bg-[rgba(10,12,14,0.6)] border border-[rgba(255,255,255,0.12)] rounded-xl shadow-[0_0_40px_rgba(0,212,255,0.15)] hover:shadow-[0_0_60px_rgba(0,212,255,0.25)] transition-shadow duration-300 overflow-hidden z-10">
                {["Any Salary", "$100k+", "$150k+", "$200k+"].map((salary) => (
                  <button
                    key={salary}
                    onClick={() => {
                      setSelectedSalary(salary)
                      setIsSalaryOpen(false)
                    }}
                    className="w-full px-3 py-2.5 text-left text-sm text-white hover:bg-[rgba(0,212,255,0.1)] transition-colors"
                  >
                    {salary}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom row: Tech stack filter tags */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[rgba(255,255,255,0.08)]">
        {/* Label with icon */}
        <div className="flex items-center gap-2 text-[rgba(255,255,255,0.6)] text-sm">
          <Code2 className="w-4 h-4" />
          <span className="font-medium">Tech Stack:</span>
        </div>
        {/* Tech stack filter buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {techStack.map((tech) => (
            <button
              key={tech}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[rgba(0,212,255,0.15)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] text-xs font-semibold hover:bg-[rgba(0,212,255,0.25)] transition-all"
            >
              {tech}
            </button>
          ))}
        </div>
      </div>
    </NavigationGlassCard>
  )
}
