"use client"

import { CheckCircle, X } from "lucide-react"
import { useEffect } from "react"

/**
 * Toast notification component with glassmorphism design
 * Auto-dismisses after 3 seconds
 */
interface ToastProps {
  message: string
  onClose: () => void
  type?: "success" | "info"
}

export function Toast({ message, onClose, type = "success" }: ToastProps) {
  // Auto-dismiss after 3 seconds
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 z-[60] animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="backdrop-blur-xl bg-[rgba(10,10,30,0.95)] border border-[rgba(255,255,255,0.12)] rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 min-w-[300px] hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-shadow">
        <CheckCircle className="w-5 h-5 text-[#00D4FF] shrink-0" />
        <p className="text-sm text-white flex-1">{message}</p>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-white transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
