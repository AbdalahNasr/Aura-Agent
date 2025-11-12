"use client"

import { NavigationGlassCard } from "./NavigationGlassCard"
import { MapPin, DollarSign, Building2, TrendingUp } from "lucide-react"

/**
 * Props interface for JobOpportunityCard component
 */
interface JobOpportunityCardProps {
  title: string // Job title (e.g., "Senior Frontend Developer")
  company: string // Company name
  location: string // Job location
  salary?: string // Optional salary range
  stack: string[] // Array of tech stack items
  match: number // Match percentage (0-100)
  description?: string // Job description
  onViewDetails?: () => void // Callback when "View Details" is clicked
}

/**
 * JobOpportunityCard - Displays a single job opportunity with all relevant details
 *
 * Features:
 * - Glass morphism design with hover effects
 * - Color-coded match percentage badge
 * - Tech stack tags
 * - Location and salary information with icons
 * - "View Details" call-to-action button
 *
 * Match percentage color coding:
 * - 90%+: Cyan (#00D4FF) - Excellent match
 * - 80-89%: Purple (#C77DFF) - Good match
 * - <80%: Deep purple (#7C3AED) - Fair match
 */
export function JobOpportunityCard({
  title,
  company,
  location,
  salary,
  stack,
  match,
  onViewDetails,
}: JobOpportunityCardProps) {
  // Determine badge color based on match percentage
  const matchColor = match >= 90 ? "#00D4FF" : match >= 80 ? "#C77DFF" : "#7C3AED"

  const hoverGlowColor = match >= 90 ? "rgba(0,212,255,0.4)" : "rgba(199,125,255,0.4)"

  return (
    <NavigationGlassCard
      className="p-6 cursor-pointer group transition-all duration-300 hover:scale-[1.02]"
      style={{
        boxShadow: "0 0 0 rgba(0,212,255,0)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 0 32px ${hoverGlowColor}, 0 0 64px ${hoverGlowColor.replace("0.4", "0.2")}`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 0 0 rgba(0,212,255,0)"
      }}
    >
      {/* Header: Job title, company, and match badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {/* Job title - changes color on hover */}
          <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#00D4FF] transition-colors">
            {title}
          </h3>
          {/* Company name with icon */}
          <div className="flex items-center gap-2 text-[rgba(255,255,255,0.7)] text-sm">
            <Building2 className="w-4 h-4" />
            <p>{company}</p>
          </div>
        </div>

        {/* Match percentage badge with dynamic color */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
          style={{
            backgroundColor: `${matchColor}20`, // 20 = ~12% opacity
            border: `1px solid ${matchColor}40`, // 40 = ~25% opacity
          }}
        >
          <TrendingUp className="w-4 h-4" style={{ color: matchColor }} />
          <span className="text-sm font-bold" style={{ color: matchColor }}>
            {match}%
          </span>
        </div>
      </div>

      {/* Location and salary information */}
      <div className="flex items-center gap-4 mb-4 text-sm text-[rgba(255,255,255,0.7)]">
        {/* Location with pin icon */}
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          {location}
        </div>
        {/* Salary (if provided) with dollar icon */}
        {salary && (
          <div className="flex items-center gap-1.5">
            <DollarSign className="w-4 h-4" />
            {salary}
          </div>
        )}
      </div>

      {/* Tech stack tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {stack.map((tech, i) => (
          <span
            key={i}
            className="px-3 py-1 text-xs rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] text-white font-medium"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Call-to-action button */}
      <button
        onClick={onViewDetails}
        className="w-full py-2.5 rounded-xl bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] text-sm font-semibold hover:bg-[rgba(0,212,255,0.2)] transition-all"
      >
        View Details
      </button>
    </NavigationGlassCard>
  )
}
