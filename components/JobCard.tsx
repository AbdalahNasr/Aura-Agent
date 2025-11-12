import { GlassCard } from "./GlassCard"
import { MapPin, DollarSign, Building2, TrendingUp } from "lucide-react"

interface JobCardProps {
  title: string
  company: string
  location: string
  salary?: string
  stack: string[]
  match: number
  url?: string
}

export function JobCard({ title, company, location, salary, stack, match }: JobCardProps) {
  const matchColor = match >= 90 ? "#00D4FF" : match >= 80 ? "#C77DFF" : "#7C3AED"

  return (
    <GlassCard className="p-6 hover:shadow-[0_0_32px_rgba(0,212,255,0.35)] transition-all cursor-pointer group">
      {/* Header with match badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#00D4FF] transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2 text-[rgba(255,255,255,0.7)] text-sm">
            <Building2 className="w-4 h-4" />
            <p>{company}</p>
          </div>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
          style={{
            backgroundColor: `${matchColor}20`,
            border: `1px solid ${matchColor}40`,
          }}
        >
          <TrendingUp className="w-4 h-4" style={{ color: matchColor }} />
          <span className="text-sm font-bold" style={{ color: matchColor }}>
            {match}%
          </span>
        </div>
      </div>

      {/* Location and Salary */}
      <div className="flex items-center gap-4 mb-4 text-sm text-[rgba(255,255,255,0.7)]">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          {location}
        </div>
        {salary && (
          <div className="flex items-center gap-1.5">
            <DollarSign className="w-4 h-4" />
            {salary}
          </div>
        )}
      </div>

      {/* Tech Stack */}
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

      {/* View Details Button */}
      <button className="w-full py-2.5 rounded-xl bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] text-[#00D4FF] text-sm font-semibold hover:bg-[rgba(0,212,255,0.2)] transition-all">
        View Details
      </button>
    </GlassCard>
  )
}
