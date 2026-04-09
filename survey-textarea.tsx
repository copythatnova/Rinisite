"use client"

import { cn } from "@/lib/utils"

interface SurveyProgressProps {
  currentStep: number
  totalSteps: number
  sectionTitles: string[]
}

export function SurveyProgress({ currentStep, totalSteps, sectionTitles }: SurveyProgressProps) {
  const progress = ((currentStep) / totalSteps) * 100

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      {/* Section title */}
      <div className="text-center mb-4">
        <span className="text-sm font-medium text-[#E880B9] uppercase tracking-widest">
          {currentStep === 0 ? "Welcome" : `Section ${currentStep} of ${totalSteps}`}
        </span>
        {currentStep > 0 && (
          <h3 className="text-lg font-serif text-foreground/80 mt-1">
            {sectionTitles[currentStep - 1]}
          </h3>
        )}
      </div>

      {/* Progress bar */}
      <div className="relative h-2 bg-white/50 rounded-full overflow-hidden backdrop-blur-sm">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#E880B9] to-[#6BD0C6] rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
        {/* Shine effect */}
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className="flex justify-between mt-3">
        {Array.from({ length: totalSteps + 1 }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-500",
              index <= currentStep
                ? "bg-gradient-to-br from-[#E880B9] to-[#6BD0C6] scale-100 shadow-lg shadow-[#E880B9]/30"
                : "bg-white/60 scale-75"
            )}
          />
        ))}
      </div>
    </div>
  )
}
