"use client"

import { Search, Code2 } from "lucide-react"
import { GlassCard } from "./GlassCard"
import { useState } from "react"

export function FiltersBar() {
  const [searchQuery, setSearchQuery] = useState("")
  const techStack = ["React", "Next.js", "NestJS", "TypeScript", "Node.js"]

  return (
    <GlassCard className="p-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
        {/* Search Input */}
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

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-2">
          <select className="px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-sm focus:outline-none focus:border-[#00D4FF] transition-all cursor-pointer hover:bg-[rgba(255,255,255,0.08)]">
            <option>All Types</option>
            <option>Full-time</option>
            <option>Contract</option>
            <option>Part-time</option>
          </select>

          <select className="px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-white text-sm focus:outline-none focus:border-[#00D4FF] transition-all cursor-pointer hover:bg-[rgba(255,255,255,0.08)]">
            <option>Any Salary</option>
            <option>$100k+</option>
            <option>$150k+</option>
            <option>$200k+</option>
          </select>
        </div>
      </div>

      {/* Tech Stack Filters */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-2 text-[rgba(255,255,255,0.6)] text-sm">
          <Code2 className="w-4 h-4" />
          <span className="font-medium">Tech Stack:</span>
        </div>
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
    </GlassCard>
  )
}
