import type React from "react"
import { cn } from "@/lib/utils"

/**
 * Props interface for NavigationGlassCard component
 */
interface NavigationGlassCardProps {
  children: React.ReactNode
  className?: string
}

/**
 * NavigationGlassCard - Reusable glass morphism card component
 *
 * Features:
 * - Semi-transparent background with backdrop blur
 * - Subtle border and shadow effects
 * - Hover state with enhanced glow
 * - Fully responsive rounded corners
 *
 * Used for: Navigation bar, hero section, job cards, filters, analytics
 */
export function NavigationGlassCard({ children, className }: NavigationGlassCardProps) {
  return (
    <div
      className={cn(
        // Base structure: rounded corners, border, and backdrop blur effect
        "rounded-2xl border backdrop-blur-[20px]",
        // Glass effect: semi-transparent white background and subtle border
        "bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.10)]",
        // Glow effects: default cyan glow that intensifies on hover
        "shadow-[0_0_24px_rgba(0,212,255,0.15)] hover:shadow-[0_0_32px_rgba(0,212,255,0.25)] hover:border-[rgba(0,212,255,0.3)]",
        // Smooth transitions for all hover effects
        "transition-all duration-300",
        className,
      )}
    >
      {children}
    </div>
  )
}
