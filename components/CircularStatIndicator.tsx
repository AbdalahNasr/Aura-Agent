/**
 * Props interface for CircularStatIndicator component
 */
interface CircularStatIndicatorProps {
  label: string // Descriptive label (e.g., "Active Searches")
  value: number // Main numeric value to display
  change?: number // Optional change indicator (e.g., +8)
  color?: string // Custom color for the progress ring and badge
}

/**
 * CircularStatIndicator - Animated circular progress indicator with value display
 *
 * Features:
 * - SVG-based circular progress ring with custom color
 * - Large center value display
 * - Optional change badge showing increases
 * - Hover animation that thickens the progress ring
 * - Fully responsive sizing
 *
 * Used for: Displaying key metrics like active searches and daily applications
 */
export function CircularStatIndicator({ label, value, change, color = "#00D4FF" }: CircularStatIndicatorProps) {
  // SVG circle calculations for progress ring
  const radius = 56 // Radius of the progress circle
  const circumference = 2 * Math.PI * radius // Total circle circumference
  const progress = 75 // Progress percentage (fixed at 75% for design consistency)
  const offset = circumference - (progress / 100) * circumference // SVG stroke offset for progress

  return (
    <div className="flex flex-col items-center gap-3 md:gap-4">
      {/* Circular progress indicator with hover effect */}
      <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center group cursor-pointer">
        {/* SVG for circular progress rings */}
        <svg className="w-28 h-28 md:w-36 md:h-36 -rotate-90" viewBox="0 0 128 128">
          {/* Background ring - subtle gray */}
          <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
          {/* Progress ring - colored with glow effect */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference} // Total length
            strokeDashoffset={offset} // Progress offset
            className="transition-all duration-500 group-hover:stroke-[6]" // Thicker on hover
            style={{ filter: `drop-shadow(0 0 8px ${color})` }} // Glow effect
          />
        </svg>

        {/* Center content: value and change indicator */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {/* Main numeric value */}
          <span className="text-3xl md:text-4xl font-bold text-white">{value}</span>

          {/* Optional change badge (e.g., "+8") */}
          {change !== undefined && (
            <span
              className="text-xs md:text-sm font-semibold mt-1 px-2 py-0.5 rounded-full"
              style={{
                color: color,
                backgroundColor: `${color}18`, // 18 = ~10% opacity in hex
                border: `1px solid ${color}30`, // 30 = ~19% opacity in hex
              }}
            >
              +{change}
            </span>
          )}
        </div>
      </div>

      {/* Label below the circular indicator */}
      <p className="text-xs md:text-sm font-medium text-[rgba(255,255,255,0.8)]">{label}</p>
    </div>
  )
}
