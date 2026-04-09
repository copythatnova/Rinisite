"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SurveyCardProps {
  children: ReactNode
  className?: string
  animate?: boolean
}

export function SurveyCard({ children, className, animate = true }: SurveyCardProps) {
  return (
    <div
      className={cn(
        "relative backdrop-blur-xl bg-white/70 rounded-3xl p-8 md:p-10",
        "border border-white/50 shadow-[0_8px_32px_rgba(232,128,185,0.15)]",
        "transition-all duration-700 ease-out",
        animate && "animate-in fade-in slide-in-from-bottom-4",
        className
      )}
    >
      {/* Glossy overlay */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}
