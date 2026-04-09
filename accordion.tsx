"use client"

import { cn } from "@/lib/utils"

interface SurveySelectProps {
  id: string
  label: string
  sublabel?: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  required?: boolean
}

export function SurveySelect({
  id,
  label,
  sublabel,
  value,
  onChange,
  options,
  required = false,
}: SurveySelectProps) {
  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block">
        <span className="text-lg font-medium text-foreground">
          {label}
          {required && <span className="text-[#E880B9] ml-1">*</span>}
        </span>
        {sublabel && (
          <span className="block text-sm text-muted-foreground mt-1">{sublabel}</span>
        )}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full px-5 py-4 rounded-2xl appearance-none cursor-pointer",
            "bg-white/60 backdrop-blur-sm",
            "border-2 border-white/50",
            "text-foreground",
            "focus:outline-none focus:border-[#6BD0C6] focus:bg-white/80",
            "transition-all duration-300 ease-out",
            "shadow-inner shadow-black/5"
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            className="w-5 h-5 text-[#6BD0C6]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
