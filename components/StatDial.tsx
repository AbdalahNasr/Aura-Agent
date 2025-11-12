interface StatDialProps {
  label: string
  value: number
  change?: number
  color?: string
}

export function StatDial({ label, value, change, color = "#00D4FF" }: StatDialProps) {
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const progress = 75
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-3 md:gap-4">
      <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center group cursor-pointer">
        <svg className="w-28 h-28 md:w-36 md:h-36 -rotate-90" viewBox="0 0 128 128">
          <circle cx="64" cy="64" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500 group-hover:stroke-[6]"
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl md:text-4xl font-bold text-white">{value}</span>
          {change !== undefined && (
            <span
              className="text-xs md:text-sm font-semibold mt-1 px-2 py-0.5 rounded-full"
              style={{
                color: color,
                backgroundColor: `${color}18`,
                border: `1px solid ${color}30`,
              }}
            >
              +{change}
            </span>
          )}
        </div>
      </div>
      <p className="text-xs md:text-sm font-medium text-[rgba(255,255,255,0.8)]">{label}</p>
    </div>
  )
}
