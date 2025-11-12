"use client"

import type React from "react"

import { NavigationGlassCard } from "@/components/NavigationGlassCard"
import { TrendingUp } from "lucide-react"
import { useState } from "react"

/**
 * Daily data point interface for the analytics chart
 */
interface DailyData {
  day: string // Day abbreviation (Mon, Tue, etc.)
  applications: number // Number of job applications sent
  responses: number // Number of responses received
}

/**
 * WeeklyAnalyticsChart - Interactive dual-line chart showing weekly application and response trends
 *
 * Features:
 * - Dual-line SVG chart with smooth curves
 * - Interactive hover effect with vertical line indicator
 * - Tooltip showing exact values on hover
 * - Animated data point enlargement on hover
 * - Legend with color-coded indicators
 * - Summary statistics grid below chart
 * - Glass morphism design
 * - Fully responsive layout
 *
 * Data visualization:
 * - Cyan line: Job applications sent
 * - Purple line: Responses received
 * - Clean design without visible axes
 * - Glowing data points and lines
 */
export function WeeklyAnalyticsChart() {
  // State for tracking which day is being hovered
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(null)
  // State for tracking mouse position (currently unused but available for future enhancements)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // Weekly data - in production this would come from an API
  const weeklyData: DailyData[] = [
    { day: "Mon", applications: 8, responses: 3 },
    { day: "Tue", applications: 12, responses: 4 },
    { day: "Wed", applications: 15, responses: 5 },
    { day: "Thu", applications: 10, responses: 6 },
    { day: "Fri", applications: 18, responses: 8 },
    { day: "Sat", applications: 6, responses: 3 },
    { day: "Sun", applications: 9, responses: 5 },
  ]

  // Calculate maximum value for scaling the chart
  const maxValue = Math.max(...weeklyData.map((d) => Math.max(d.applications, d.responses)))
  const chartHeight = 200 // Fixed chart height in pixels

  /**
   * Handles mouse movement over the chart for hover effects
   */
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget
    const rect = svg.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setMousePosition({ x, y })
  }

  return (
    <section className="w-full">
      {/* Section header */}
      <div className="mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Analytics</h2>
        <p className="text-sm md:text-base text-[rgba(255,255,255,0.7)]">Track your application and response trends</p>
      </div>

      <NavigationGlassCard className="p-4 md:p-8">
        {/* Chart legend */}
        <div className="flex items-center justify-end gap-4 md:gap-6 mb-4 md:mb-6">
          {/* Applications legend item */}
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#00D4FF]"
              style={{ boxShadow: "0 0 8px #00D4FF" }}
            />
            <span className="text-xs md:text-sm text-[rgba(255,255,255,0.8)]">Applications</span>
          </div>
          {/* Responses legend item */}
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#C77DFF]"
              style={{ boxShadow: "0 0 8px #C77DFF" }}
            />
            <span className="text-xs md:text-sm text-[rgba(255,255,255,0.8)]">Responses</span>
          </div>
        </div>

        {/* Chart container */}
        <div className="relative" style={{ height: chartHeight }}>
          <svg
            className="w-full h-full"
            viewBox={`0 0 700 ${chartHeight}`}
            preserveAspectRatio="none"
            onMouseLeave={() => setHoveredDayIndex(null)}
            onMouseMove={handleMouseMove}
          >
            {/* Hover zones and vertical indicator line */}
            {weeklyData.map((d, i) => {
              // Calculate x position for this day
              const x = (i / (weeklyData.length - 1)) * 700
              return (
                <g key={`hover-${i}`}>
                  {/* Invisible hover zone for detecting mouse position */}
                  <rect
                    x={i === 0 ? 0 : x - 50}
                    y="0"
                    width={i === 0 || i === weeklyData.length - 1 ? 50 : 100}
                    height={chartHeight}
                    fill="transparent"
                    onMouseEnter={() => setHoveredDayIndex(i)}
                    style={{ cursor: "pointer" }}
                  />

                  {/* Show vertical line and enlarged points when hovering this day */}
                  {hoveredDayIndex === i && (
                    <>
                      {/* Vertical indicator line */}
                      <line x1={x} y1="0" x2={x} y2={chartHeight} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                      {/* Enlarged application data point */}
                      <circle
                        cx={x}
                        cy={chartHeight - (d.applications / maxValue) * chartHeight}
                        r="8"
                        fill="#00D4FF"
                        style={{ filter: "drop-shadow(0 0 8px #00D4FF)" }}
                      />
                      {/* Enlarged response data point */}
                      <circle
                        cx={x}
                        cy={chartHeight - (d.responses / maxValue) * chartHeight}
                        r="8"
                        fill="#C77DFF"
                        style={{ filter: "drop-shadow(0 0 8px #C77DFF)" }}
                      />
                    </>
                  )}
                </g>
              )
            })}

            {/* Applications line (cyan) */}
            <polyline
              points={weeklyData
                .map((d, i) => {
                  const x = (i / (weeklyData.length - 1)) * 700
                  const y = chartHeight - (d.applications / maxValue) * chartHeight
                  return `${x},${y}`
                })
                .join(" ")}
              fill="none"
              stroke="#00D4FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: "drop-shadow(0 0 6px rgba(0,212,255,0.6))" }}
            />

            {/* Applications data points (small circles) */}
            {weeklyData.map((d, i) => {
              const x = (i / (weeklyData.length - 1)) * 700
              const y = chartHeight - (d.applications / maxValue) * chartHeight
              const isHovered = hoveredDayIndex === i
              // Hide normal points when hovering to show enlarged ones instead
              if (isHovered) return null
              return (
                <circle
                  key={`app-${i}`}
                  cx={x}
                  cy={y}
                  r="4"
                  fill="#00D4FF"
                  style={{ filter: "drop-shadow(0 0 4px #00D4FF)" }}
                />
              )
            })}

            {/* Responses line (purple) */}
            <polyline
              points={weeklyData
                .map((d, i) => {
                  const x = (i / (weeklyData.length - 1)) * 700
                  const y = chartHeight - (d.responses / maxValue) * chartHeight
                  return `${x},${y}`
                })
                .join(" ")}
              fill="none"
              stroke="#C77DFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: "drop-shadow(0 0 6px rgba(199,125,255,0.6))" }}
            />

            {/* Responses data points (small circles) */}
            {weeklyData.map((d, i) => {
              const x = (i / (weeklyData.length - 1)) * 700
              const y = chartHeight - (d.responses / maxValue) * chartHeight
              const isHovered = hoveredDayIndex === i
              // Hide normal points when hovering to show enlarged ones instead
              if (isHovered) return null
              return (
                <circle
                  key={`resp-${i}`}
                  cx={x}
                  cy={y}
                  r="4"
                  fill="#C77DFF"
                  style={{ filter: "drop-shadow(0 0 4px #C77DFF)" }}
                />
              )
            })}
          </svg>

          {/* Tooltip showing exact values on hover */}
          {hoveredDayIndex !== null && (
            <div
              className="absolute pointer-events-none z-10"
              style={{
                left: `${(hoveredDayIndex / (weeklyData.length - 1)) * 100}%`,
                top: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="bg-[rgba(10,10,20,0.95)] backdrop-blur-xl border border-[rgba(255,255,255,0.15)] rounded-xl px-3 md:px-4 py-2 md:py-3 shadow-2xl">
                {/* Day label */}
                <div className="text-xs text-[rgba(255,255,255,0.6)] mb-1.5 font-medium">
                  {weeklyData[hoveredDayIndex].day}
                </div>
                {/* Values */}
                <div className="flex flex-col gap-1">
                  {/* Applications count */}
                  <div className="flex items-center gap-2">
                    <span className="text-[#00D4FF] text-xs md:text-sm">Applications:</span>
                    <span className="text-white font-bold text-sm md:text-base">
                      {weeklyData[hoveredDayIndex].applications}
                    </span>
                  </div>
                  {/* Responses count */}
                  <div className="flex items-center gap-2">
                    <span className="text-[#C77DFF] text-xs md:text-sm">Responses:</span>
                    <span className="text-white font-bold text-sm md:text-base">
                      {weeklyData[hoveredDayIndex].responses}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Summary statistics grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-6 md:mt-8">
          {/* Total applications stat */}
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#00D4FF] mb-1">78</div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">Total Apps</div>
          </div>
          {/* Total responses stat */}
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#C77DFF] mb-1">33</div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">Responses</div>
          </div>
          {/* Response rate stat */}
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#00D4FF] mb-1">42%</div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">Response Rate</div>
          </div>
          {/* Week-over-week growth stat */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
              <span className="text-2xl md:text-3xl font-bold text-green-400">24%</span>
            </div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">vs Last Week</div>
          </div>
        </div>
      </NavigationGlassCard>
    </section>
  )
}
