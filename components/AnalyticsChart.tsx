"use client"

import type React from "react"

import { GlassCard } from "@/components/GlassCard"
import { TrendingUp } from "lucide-react"
import { useState } from "react"

export function AnalyticsChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const data = [
    { day: "Mon", applications: 8, responses: 3 },
    { day: "Tue", applications: 12, responses: 4 },
    { day: "Wed", applications: 15, responses: 5 },
    { day: "Thu", applications: 10, responses: 6 },
    { day: "Fri", applications: 18, responses: 8 },
    { day: "Sat", applications: 6, responses: 3 },
    { day: "Sun", applications: 9, responses: 5 },
  ]

  const maxValue = Math.max(...data.map((d) => Math.max(d.applications, d.responses)))
  const chartHeight = 200

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget
    const rect = svg.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setMousePosition({ x, y })
  }

  return (
    <section className="w-full">
      <div className="mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Analytics</h2>
        <p className="text-sm md:text-base text-[rgba(255,255,255,0.7)]">Track your application and response trends</p>
      </div>

      <GlassCard className="p-4 md:p-8">
        {/* Legend */}
        <div className="flex items-center justify-end gap-4 md:gap-6 mb-4 md:mb-6">
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#00D4FF]"
              style={{ boxShadow: "0 0 8px #00D4FF" }}
            />
            <span className="text-xs md:text-sm text-[rgba(255,255,255,0.8)]">Applications</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#C77DFF]"
              style={{ boxShadow: "0 0 8px #C77DFF" }}
            />
            <span className="text-xs md:text-sm text-[rgba(255,255,255,0.8)]">Responses</span>
          </div>
        </div>

        <div className="relative" style={{ height: chartHeight }}>
          <svg
            className="w-full h-full"
            viewBox={`0 0 700 ${chartHeight}`}
            preserveAspectRatio="none"
            onMouseLeave={() => setHoveredIndex(null)}
            onMouseMove={handleMouseMove}
          >
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1="0"
                y1={i * (chartHeight / 4)}
                x2="700"
                y2={i * (chartHeight / 4)}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            ))}

            {/* Hover zones and vertical line */}
            {data.map((d, i) => {
              const x = (i / (data.length - 1)) * 700
              return (
                <g key={`hover-${i}`}>
                  {/* Hover zone */}
                  <rect
                    x={i === 0 ? 0 : x - 50}
                    y="0"
                    width={i === 0 || i === data.length - 1 ? 50 : 100}
                    height={chartHeight}
                    fill="transparent"
                    onMouseEnter={() => setHoveredIndex(i)}
                    style={{ cursor: "pointer" }}
                  />

                  {hoveredIndex === i && (
                    <>
                      <line x1={x} y1="0" x2={x} y2={chartHeight} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                      <circle
                        cx={x}
                        cy={chartHeight - (d.applications / maxValue) * chartHeight}
                        r="8"
                        fill="#00D4FF"
                        style={{ filter: "drop-shadow(0 0 8px #00D4FF)" }}
                      />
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

            {/* Applications line */}
            <polyline
              points={data
                .map((d, i) => {
                  const x = (i / (data.length - 1)) * 700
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

            {/* Applications points */}
            {data.map((d, i) => {
              const x = (i / (data.length - 1)) * 700
              const y = chartHeight - (d.applications / maxValue) * chartHeight
              const isHovered = hoveredIndex === i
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

            {/* Responses line */}
            <polyline
              points={data
                .map((d, i) => {
                  const x = (i / (data.length - 1)) * 700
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

            {/* Responses points */}
            {data.map((d, i) => {
              const x = (i / (data.length - 1)) * 700
              const y = chartHeight - (d.responses / maxValue) * chartHeight
              const isHovered = hoveredIndex === i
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

          {hoveredIndex !== null && (
            <div
              className="absolute pointer-events-none z-10"
              style={{
                left: `${(hoveredIndex / (data.length - 1)) * 100}%`,
                top: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="bg-[rgba(10,10,20,0.95)] backdrop-blur-xl border border-[rgba(255,255,255,0.15)] rounded-xl px-3 md:px-4 py-2 md:py-3 shadow-2xl">
                <div className="text-xs text-[rgba(255,255,255,0.6)] mb-1.5 font-medium">{data[hoveredIndex].day}</div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[#00D4FF] text-xs md:text-sm">Applications:</span>
                    <span className="text-white font-bold text-sm md:text-base">{data[hoveredIndex].applications}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#C77DFF] text-xs md:text-sm">Responses:</span>
                    <span className="text-white font-bold text-sm md:text-base">{data[hoveredIndex].responses}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Day labels */}
          <div className="flex justify-between mt-3 md:mt-4 px-1">
            {data.map((d, i) => (
              <span key={i} className="text-xs text-[rgba(255,255,255,0.5)]">
                {d.day}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mt-6 md:mt-8">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#00D4FF] mb-1">78</div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">Total Apps</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#C77DFF] mb-1">33</div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">Responses</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#00D4FF] mb-1">42%</div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">Response Rate</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-green-400" />
              <span className="text-2xl md:text-3xl font-bold text-green-400">24%</span>
            </div>
            <div className="text-xs text-[rgba(255,255,255,0.6)]">vs Last Week</div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
