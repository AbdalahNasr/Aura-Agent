import type React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border backdrop-blur-[20px]",
        "bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.10)]",
        "shadow-[0_0_24px_rgba(0,212,255,0.15)] hover:shadow-[0_0_32px_rgba(0,212,255,0.25)] hover:border-[rgba(0,212,255,0.3)]",
        "transition-all duration-300",
        className,
      )}
    >
      {children}
    </div>
  )
}
