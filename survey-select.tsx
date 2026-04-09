"use client"

import { cn } from "@/lib/utils"

interface SurveyInputProps {
  id: string
  name?: string
  label: string
  sublabel?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  type?: "text" | "email" | "tel" | "url"
  required?: boolean
}

export function SurveyInput({
  id,
  name,
  label,
  sublabel,
  placeholder,
  value,
  onChange,
  type = "text",
  required = false,
}: SurveyInputProps) {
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
      <input
        id={id}
        name={name || id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full px-5 py-4 rounded-2xl",
          "bg-white/60 backdrop-blur-sm",
          "border-2 border-white/50",
          "text-foreground placeholder:text-muted-foreground/60",
          "focus:outline-none focus:border-[#6BD0C6] focus:bg-white/80",
          "transition-all duration-300 ease-out",
          "shadow-inner shadow-black/5"
        )}
      />
    </div>
  )
}
