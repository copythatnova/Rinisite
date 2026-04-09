"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface SurveyCheckboxGroupProps {
  name?: string
  label: string
  sublabel?: string
  options: { value: string; label: string; description?: string }[]
  selectedValues: string[]
  onChange: (values: string[]) => void
  required?: boolean
}

export function SurveyCheckboxGroup({
  name,
  label,
  sublabel,
  options,
  selectedValues,
  onChange,
  required = false,
}: SurveyCheckboxGroupProps) {
  const toggleOption = (value: string) => {
    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter((v) => v !== value))
    } else {
      onChange([...selectedValues, value])
    }
  }

  return (
    <div className="space-y-4">
      {name && <input type="hidden" name={name} value={selectedValues.join(", ")} />}
      <div>
        <span className="text-lg font-medium text-foreground">
          {label}
          {required && <span className="text-[#E880B9] ml-1">*</span>}
        </span>
        {sublabel && (
          <span className="block text-sm text-muted-foreground mt-1">{sublabel}</span>
        )}
      </div>
      <div className="grid gap-3">
        {options.map((option) => {
          const isSelected = selectedValues.includes(option.value)
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => toggleOption(option.value)}
              className={cn(
                "flex items-start gap-4 p-4 rounded-2xl text-left transition-all duration-300",
                "border-2 backdrop-blur-sm",
                isSelected
                  ? "bg-gradient-to-r from-[#E880B9]/10 to-[#6BD0C6]/10 border-[#6BD0C6] shadow-lg shadow-[#6BD0C6]/10"
                  : "bg-white/40 border-white/50 hover:bg-white/60 hover:border-[#E880B9]/30"
              )}
            >
              <div
                className={cn(
                  "flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-300",
                  isSelected
                    ? "bg-gradient-to-br from-[#E880B9] to-[#6BD0C6] text-white"
                    : "bg-white/60 border-2 border-[#E880B9]/30"
                )}
              >
                {isSelected && <Check className="w-4 h-4" />}
              </div>
              <div>
                <span className="font-medium text-foreground">{option.label}</span>
                {option.description && (
                  <span className="block text-sm text-muted-foreground mt-0.5">
                    {option.description}
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
