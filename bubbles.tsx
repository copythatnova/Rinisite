"use client"

import { BubbleBackground } from "@/components/bubbles"
import { SurveyForm } from "@/components/survey/survey-form"

export default function SurveyPage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated bubble background */}
      <BubbleBackground />

      {/* Gradient background layers */}
      <div className="fixed inset-0 -z-10">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#fdf2f8] via-[#fce7f3] to-[#e0f2fe]" />
        
        {/* Floating gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E880B9]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#6BD0C6]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#E880B9]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header with logo */}
      <header className="relative z-20 pt-6 pb-4">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center justify-center gap-3">
            {/* Crown Logo SVG */}
            <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
              <path d="M15 75 L85 75 L95 30 L70 55 L50 20 L30 55 L5 30 Z" fill="#1F2937" stroke="#1F2937" strokeWidth="3" strokeLinejoin="round"/>
              <circle cx="50" cy="12" r="6" fill="#E880B9" />
              <circle cx="28" cy="45" r="4" fill="#6BD0C6" />
              <circle cx="72" cy="45" r="4" fill="#6BD0C6" />
              <path d="M15 82 Q 50 95 85 82" fill="none" stroke="#6BD0C6" strokeWidth="6" strokeLinecap="round"/>
            </svg>
            <div className="text-center">
              <h1 className="font-serif text-xl md:text-2xl font-bold text-[#1F2937] tracking-tight">
                The Queen&apos;s Helpers
              </h1>
              <p className="text-xs text-[#E880B9] font-medium tracking-widest uppercase">
                Charlotte&apos;s Most Trusted Cleaning Team
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Survey content */}
      <div className="relative z-10">
        <SurveyForm />
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center">
        <p className="text-sm text-muted-foreground/60">
          The Queen&apos;s Helpers Cleaning Services LLC • Charlotte, NC
        </p>
      </footer>

      {/* Floating cleaning elements for ambiance */}
      <div className="fixed bottom-10 left-10 opacity-20 pointer-events-none animate-bounce" style={{ animationDuration: "3s" }}>
        <svg width="60" height="60" viewBox="0 0 100 100" className="text-[#6BD0C6]">
          <ellipse cx="50" cy="70" rx="35" ry="15" fill="currentColor" opacity="0.5"/>
          <rect x="35" y="20" width="30" height="50" rx="8" fill="currentColor"/>
          <rect x="45" y="5" width="10" height="20" rx="3" fill="currentColor"/>
        </svg>
      </div>

      <div className="fixed top-1/3 right-10 opacity-15 pointer-events-none animate-pulse" style={{ animationDuration: "4s" }}>
        <svg width="50" height="50" viewBox="0 0 100 100" className="text-[#E880B9]">
          <circle cx="30" cy="30" r="20" fill="currentColor" opacity="0.8"/>
          <circle cx="60" cy="40" r="15" fill="currentColor" opacity="0.6"/>
          <circle cx="45" cy="65" r="25" fill="currentColor" opacity="0.4"/>
        </svg>
      </div>
    </main>
  )
}
