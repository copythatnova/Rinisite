"use client"

import { useState, useCallback } from "react"
import { SurveyCard } from "./survey-card"
import { SurveyProgress } from "./survey-progress"
import { SurveyTextarea } from "./survey-textarea"
import { SurveyInput } from "./survey-input"
import { SurveyRadioGroup } from "./survey-radio-group"
import { SurveyCheckboxGroup } from "./survey-checkbox-group"
import { ArrowRight, ArrowLeft, Sparkles, Crown } from "lucide-react"
import { cn } from "@/lib/utils"

const SECTION_TITLES = [
  "First Impression",
  "Brand Identity",
  "Service & Pricing",
  "Brand Direction",
  "Signature Details",
  "Final Details",
]

interface SurveyData {
  // Section 1: First Impression
  immediateReaction: string
  feltGood: string
  feltOff: string
  strangerPerception: string
  // Section 2: Brand Identity
  whyStarted: string
  proudOf: string
  bestClients: string
  worstClients: string
  brandPersonality: string
  // Section 3: Services & Pricing
  knownForServices: string[]
  avoidServices: string[]
  minimumPrice: string
  pricingPreference: string
  topZipCodes: string
  // Section 4: Brand Direction
  websiteFeel: string
  inspirationLinks: string
  preferredColors: string
  brandPosition: string
  // Section 5: Signature Details
  clientNotices: string
  signatureTouches: string
  annoyingQuestions: string
  neverExpect: string
  teamInfo: string
  // Section 6: Final
  contactPhone: string
  contactEmail: string
  showStartingPrice: string
  superhostPositioning: string
  anythingElse: string
}

const initialData: SurveyData = {
  immediateReaction: "",
  feltGood: "",
  feltOff: "",
  strangerPerception: "",
  whyStarted: "",
  proudOf: "",
  bestClients: "",
  worstClients: "",
  brandPersonality: "",
  knownForServices: [],
  avoidServices: [],
  minimumPrice: "",
  pricingPreference: "",
  topZipCodes: "",
  websiteFeel: "",
  inspirationLinks: "",
  preferredColors: "",
  brandPosition: "",
  clientNotices: "",
  signatureTouches: "",
  annoyingQuestions: "",
  neverExpect: "",
  teamInfo: "",
  contactPhone: "",
  contactEmail: "",
  showStartingPrice: "",
  superhostPositioning: "",
  anythingElse: "",
}

export function SurveyForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [data, setData] = useState<SurveyData>(initialData)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const updateData = useCallback(<K extends keyof SurveyData>(key: K, value: SurveyData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }))
  }, [])

  const nextStep = () => {
    if (currentStep < 6) {
      setCurrentStep((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // Prevent default to keep user on page during multi-step flow
    // On final step, you can remove e.preventDefault() to allow native form submission
    // or handle submission with your own backend logic here
    e.preventDefault()
    
    if (currentStep < 6) return
    
    // TODO: Connect to your backend here
    // Example: const formData = new FormData(e.currentTarget)
    // await fetch('/api/your-endpoint', { method: 'POST', body: formData })
    
    setIsSubmitted(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <SurveyCard className="max-w-xl w-full text-center">
          <div className="mb-6">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#E880B9] to-[#6BD0C6] flex items-center justify-center shadow-lg shadow-[#E880B9]/30 animate-pulse">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Your Brand Is Being Refined
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We&apos;re now translating your answers into a high-converting client system 
              designed to reduce stress, increase booking quality, and elevate your brand positioning.
            </p>
          </div>
          <div className="pt-6 border-t border-[#E880B9]/20">
            <p className="text-sm text-muted-foreground mb-4">
              You&apos;ll hear from us within 48 hours with your personalized brand strategy.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className={cn(
                "inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold",
                "bg-gradient-to-r from-[#E880B9] to-[#6BD0C6] text-white",
                "shadow-lg shadow-[#E880B9]/30",
                "hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]",
                "transition-all duration-300"
              )}
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </SurveyCard>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="min-h-screen py-8 px-4"
    >
      <div className="max-w-3xl mx-auto">
        <SurveyProgress
          currentStep={currentStep}
          totalSteps={6}
          sectionTitles={SECTION_TITLES}
        />

        {/* Welcome Screen */}
        {currentStep === 0 && (
          <SurveyCard key="welcome">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#E880B9]/20 to-[#6BD0C6]/20 flex items-center justify-center">
                <Crown className="w-8 h-8 text-[#E880B9]" />
              </div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 text-balance">
                Brand Clarity Survey
              </h1>
              <h2 className="text-xl font-medium text-[#E880B9] mb-6">
                The Queen&apos;s Helpers
              </h2>
            </div>

            <div className="bg-gradient-to-r from-[#E880B9]/5 to-[#6BD0C6]/5 rounded-2xl p-6 mb-8 border border-[#E880B9]/10">
              <p className="text-foreground leading-relaxed text-lg">
                <strong className="text-foreground">This is not a test or evaluation of you or your business.</strong>
              </p>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                This is me trying to understand your world accurately so I can build something that 
                actually reflects you—not my assumptions.
              </p>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                If something feels wrong or incomplete, I want you to say it directly. 
                That feedback is the entire point.
              </p>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={nextStep}
                className={cn(
                  "inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg",
                  "bg-gradient-to-r from-[#E880B9] to-[#6BD0C6] text-white",
                  "shadow-lg shadow-[#E880B9]/30",
                  "hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]",
                  "transition-all duration-300"
                )}
              >
                Begin Survey
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-sm text-muted-foreground mt-4">
                Takes about 10-15 minutes to complete
              </p>
            </div>
          </SurveyCard>
        )}

        {/* Section 1: First Impression */}
        {currentStep === 1 && (
          <SurveyCard key="section1">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#E880B9]/10 text-[#E880B9] mb-4">
                Easy Entry
              </span>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                First Impression
              </h2>
              <p className="text-muted-foreground mt-2">
                Let&apos;s start with your emotional reaction to the current website. No pressure—just honesty.
              </p>
            </div>

            <div className="space-y-8">
              <SurveyTextarea
                id="immediateReaction"
                name="immediate_reaction"
                label="When you first opened the website, what was your immediate reaction?"
                placeholder="Describe what you felt in the first few seconds..."
                value={data.immediateReaction}
                onChange={(v) => updateData("immediateReaction", v)}
                rows={3}
              />

              <SurveyTextarea
                id="feltGood"
                name="felt_good"
                label='What felt good or "on-brand" right away?'
                placeholder="Colors, words, images, layout..."
                value={data.feltGood}
                onChange={(v) => updateData("feltGood", v)}
                rows={3}
              />

              <SurveyTextarea
                id="feltOff"
                name="felt_off"
                label="What felt off, confusing, or not like you?"
                placeholder="Be honest—this helps me understand what to change..."
                value={data.feltOff}
                onChange={(v) => updateData("feltOff", v)}
                rows={3}
              />

              <SurveyTextarea
                id="strangerPerception"
                name="stranger_perception"
                label="If a stranger saw this site, what would they think your business is about?"
                placeholder="Describe the impression a new visitor might get..."
                value={data.strangerPerception}
                onChange={(v) => updateData("strangerPerception", v)}
                rows={3}
              />
            </div>

            <NavigationButtons onPrev={prevStep} onNext={nextStep} />
          </SurveyCard>
        )}

        {/* Section 2: Brand Identity */}
        {currentStep === 2 && (
          <SurveyCard key="section2">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#6BD0C6]/10 text-[#6BD0C6] mb-4">
                Identity Core
              </span>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Brand Origin
              </h2>
              <p className="text-muted-foreground mt-2">
                This is where meaning becomes leverage. Let&apos;s dig into what makes you <em>you</em>.
              </p>
            </div>

            <div className="space-y-8">
              <SurveyTextarea
                id="whyStarted"
                name="brand_origin"
                label="Why did you start your cleaning business in the first place?"
                placeholder="The real story—not the polished version..."
                value={data.whyStarted}
                onChange={(v) => updateData("whyStarted", v)}
                rows={4}
              />

              <SurveyTextarea
                id="proudOf"
                name="proud_moment"
                label="What part of your work are you most proud of that people rarely notice?"
                placeholder="The hidden excellence that deserves recognition..."
                value={data.proudOf}
                onChange={(v) => updateData("proudOf", v)}
                rows={3}
              />

              <SurveyTextarea
                id="bestClients"
                name="ideal_client"
                label="What kind of client makes you feel most respected and appreciated?"
                placeholder="Describe your ideal client relationship..."
                value={data.bestClients}
                onChange={(v) => updateData("bestClients", v)}
                rows={3}
              />

              <SurveyTextarea
                id="worstClients"
                name="energy_drain"
                label="What kind of client drains your energy or doesn't fit your standards?"
                sublabel="This helps us filter them out through positioning"
                placeholder="Be specific about behaviors or expectations..."
                value={data.worstClients}
                onChange={(v) => updateData("worstClients", v)}
                rows={3}
              />

              <SurveyInput
                id="brandPersonality"
                name="personality_words"
                label="If your business had a personality, how would you describe it in 3 words?"
                placeholder="e.g., Warm, Professional, Meticulous"
                value={data.brandPersonality}
                onChange={(v) => updateData("brandPersonality", v)}
              />
            </div>

            <NavigationButtons onPrev={prevStep} onNext={nextStep} />
          </SurveyCard>
        )}

        {/* Section 3: Services & Pricing */}
        {currentStep === 3 && (
          <SurveyCard key="section3">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#E880B9]/10 text-[#E880B9] mb-4">
                Reality Check
              </span>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Service + Money Logic
              </h2>
              <p className="text-muted-foreground mt-2">
                Now we shift into structure. Let&apos;s define what you want to be known for.
              </p>
            </div>

            <div className="space-y-8">
              <SurveyCheckboxGroup
                name="known_for_services"
                label="What services do you want to be known for most?"
                sublabel="Select all that apply"
                options={[
                  { value: "airbnb", label: "Airbnb / STR Turnover", description: "Short-term rental cleaning" },
                  { value: "residential", label: "Residential Standard Clean", description: "Regular home cleaning" },
                  { value: "deep", label: "Residential Deep Clean", description: "Thorough, detailed cleaning" },
                  { value: "moveinout", label: "Move In / Move Out", description: "Pre/post move cleaning" },
                  { value: "commercial", label: "Commercial / Office", description: "Business space cleaning" },
                ]}
                selectedValues={data.knownForServices}
                onChange={(v) => updateData("knownForServices", v)}
              />

              <SurveyCheckboxGroup
                name="avoid_services"
                label="What services do you NOT want to deal with anymore?"
                sublabel="Select all that apply"
                options={[
                  { value: "hoarding", label: "Hoarding situations" },
                  { value: "construction", label: "Post-construction cleanup" },
                  { value: "biohazard", label: "Biohazard / crime scene" },
                  { value: "windows", label: "Window washing (exterior)" },
                  { value: "carpet", label: "Carpet deep cleaning" },
                  { value: "other", label: "Other (describe in notes)" },
                ]}
                selectedValues={data.avoidServices}
                onChange={(v) => updateData("avoidServices", v)}
              />

              <SurveyInput
                id="minimumPrice"
                name="minimum_price"
                label="What is your ideal minimum job price to make it worth leaving the house?"
                placeholder="e.g., $150, $200..."
                value={data.minimumPrice}
                onChange={(v) => updateData("minimumPrice", v)}
              />

              <SurveyRadioGroup
                name="pricing_preference"
                label="Do you prefer:"
                options={[
                  { value: "fixed", label: "Fixed pricing", description: "Clear rates upfront" },
                  { value: "quotes", label: "Quotes after seeing the home", description: "Custom pricing per job" },
                  { value: "hybrid", label: "Hybrid approach", description: "Starting prices with adjustments" },
                ]}
                selectedValue={data.pricingPreference}
                onChange={(v) => updateData("pricingPreference", v)}
              />

              <SurveyInput
                id="topZipCodes"
                name="top_zip_codes"
                label="What are your top 3 most valuable zip codes?"
                sublabel="Areas where you want to focus your business"
                placeholder="e.g., 28202, 28203, 28205"
                value={data.topZipCodes}
                onChange={(v) => updateData("topZipCodes", v)}
              />
            </div>

            <NavigationButtons onPrev={prevStep} onNext={nextStep} />
          </SurveyCard>
        )}

        {/* Section 4: Brand Direction */}
        {currentStep === 4 && (
          <SurveyCard key="section4">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#6BD0C6]/10 text-[#6BD0C6] mb-4">
                Taste & Positioning
              </span>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Brand Direction
              </h2>
              <p className="text-muted-foreground mt-2">
                This is where we build authority. Help me understand your aesthetic vision.
              </p>
            </div>

            <div className="space-y-8">
              <SurveyTextarea
                id="websiteFeel"
                name="website_feel"
                label="If you could redesign this website completely, what would it feel like?"
                sublabel="Think: luxury, warm, fast, minimal, premium, family-oriented, etc."
                placeholder="Describe the vibe, energy, and impression you want..."
                value={data.websiteFeel}
                onChange={(v) => updateData("websiteFeel", v)}
                rows={3}
              />

              <SurveyTextarea
                id="inspirationLinks"
                name="inspiration_links"
                label="Share 1-3 websites you like the feel of (any industry)"
                sublabel="Paste URLs or describe what you like about them"
                placeholder="https://example.com - I like the clean layout and warm colors..."
                value={data.inspirationLinks}
                onChange={(v) => updateData("inspirationLinks", v)}
                rows={4}
              />

              <SurveyInput
                id="preferredColors"
                name="preferred_colors"
                label='What colors or visuals feel most "you"?'
                placeholder="e.g., Soft pinks, teal accents, clean whites..."
                value={data.preferredColors}
                onChange={(v) => updateData("preferredColors", v)}
              />

              <SurveyRadioGroup
                name="brand_position"
                label="Do you want your brand to feel more like:"
                options={[
                  { value: "luxury", label: "High-end luxury service", description: "Exclusive, premium positioning" },
                  { value: "friendly", label: "Friendly family helper", description: "Warm, approachable, trustworthy" },
                  { value: "premium-personal", label: "Premium but personal agency", description: "Professional yet personable" },
                ]}
                selectedValue={data.brandPosition}
                onChange={(v) => updateData("brandPosition", v)}
              />
            </div>

            <NavigationButtons onPrev={prevStep} onNext={nextStep} />
          </SurveyCard>
        )}

        {/* Section 5: Signature Details */}
        {currentStep === 5 && (
          <SurveyCard key="section5">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#E880B9]/10 text-[#E880B9] mb-4">
                Differentiation Engine
              </span>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Signature Details
              </h2>
              <p className="text-muted-foreground mt-2">
                This is where your conversion edge lives. The little things that make you unforgettable.
              </p>
            </div>

            <div className="space-y-8">
              <SurveyTextarea
                id="clientNotices"
                name="client_notices"
                label="What are small things you do that clients always notice or mention?"
                placeholder="The unexpected touches that delight people..."
                value={data.clientNotices}
                onChange={(v) => updateData("clientNotices", v)}
                rows={3}
              />

              <SurveyTextarea
                id="signatureTouches"
                name="signature_touches"
                label='Do you have any "signature touches"?'
                sublabel="Folding, scents, arrangements, notes, etc."
                placeholder="e.g., We arrange stuffed animals on beds, leave thank-you cards..."
                value={data.signatureTouches}
                onChange={(v) => updateData("signatureTouches", v)}
                rows={3}
              />

              <SurveyTextarea
                id="annoyingQuestions"
                name="annoying_questions"
                label="What do clients always ask you that annoys you?"
                sublabel="We will automate this away through the website"
                placeholder="The repetitive questions you're tired of answering..."
                value={data.annoyingQuestions}
                onChange={(v) => updateData("annoyingQuestions", v)}
                rows={3}
              />

              <SurveyTextarea
                id="neverExpect"
                name="never_expect"
                label="What should people NEVER expect from your service?"
                sublabel="Setting clear boundaries attracts better clients"
                placeholder="e.g., Same-day bookings, window exteriors, organizing..."
                value={data.neverExpect}
                onChange={(v) => updateData("neverExpect", v)}
                rows={3}
              />

              <SurveyTextarea
                id="teamInfo"
                name="team_info"
                label="Who is currently on your team?"
                sublabel="Or should we keep it anonymous for scaling purposes?"
                placeholder="Names and roles, or 'keep anonymous'..."
                value={data.teamInfo}
                onChange={(v) => updateData("teamInfo", v)}
                rows={2}
              />
            </div>

            <NavigationButtons onPrev={prevStep} onNext={nextStep} />
          </SurveyCard>
        )}

        {/* Section 6: Final Details */}
        {currentStep === 6 && (
          <SurveyCard key="section6">
            <div className="mb-8">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#6BD0C6]/10 text-[#6BD0C6] mb-4">
                Strategic Checkout
              </span>
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Final Details
              </h2>
              <p className="text-muted-foreground mt-2">
                Almost done! Just a few more details to finalize your brand strategy.
              </p>
            </div>

            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <SurveyInput
                  id="contactPhone"
                  name="contact_phone"
                  label="Best phone for leads"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={data.contactPhone}
                  onChange={(v) => updateData("contactPhone", v)}
                />

                <SurveyInput
                  id="contactEmail"
                  name="contact_email"
                  label="Best email for leads"
                  type="email"
                  placeholder="hello@queenshelpers.com"
                  value={data.contactEmail}
                  onChange={(v) => updateData("contactEmail", v)}
                />
              </div>

              <SurveyRadioGroup
                name="show_starting_price"
                label='Would you like a "starting at" price shown on the website for faster booking?'
                options={[
                  { value: "yes", label: "Yes", description: "Show starting prices to filter serious inquiries" },
                  { value: "no", label: "No", description: "Keep pricing conversation-based" },
                  { value: "maybe", label: "Not sure yet", description: "Discuss this in strategy session" },
                ]}
                selectedValue={data.showStartingPrice}
                onChange={(v) => updateData("showStartingPrice", v)}
              />

              <SurveyRadioGroup
                name="superhost_positioning"
                label='Are you open to positioning your Airbnb service as "Superhost-level turnover service"?'
                options={[
                  { value: "yes", label: "Yes, absolutely", description: "This is a key differentiator" },
                  { value: "no", label: "No, prefer general positioning" },
                  { value: "discuss", label: "Let's discuss", description: "Want to explore options" },
                ]}
                selectedValue={data.superhostPositioning}
                onChange={(v) => updateData("superhostPositioning", v)}
              />

              <SurveyTextarea
                id="anythingElse"
                name="anything_else"
                label="Anything else I should know before I finalize the website?"
                placeholder="Dreams, concerns, specific requests, or anything on your mind..."
                value={data.anythingElse}
                onChange={(v) => updateData("anythingElse", v)}
                rows={4}
              />
            </div>

            <div className="flex items-center justify-between pt-8 mt-8 border-t border-[#E880B9]/20">
              <button
                type="button"
                onClick={prevStep}
                className={cn(
                  "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium",
                  "bg-white/60 text-foreground border-2 border-white/50",
                  "hover:bg-white/80 hover:border-[#E880B9]/30",
                  "transition-all duration-300"
                )}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                type="submit"
                className={cn(
                  "inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold",
                  "bg-gradient-to-r from-[#E880B9] to-[#6BD0C6] text-white",
                  "shadow-lg shadow-[#E880B9]/30",
                  "hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]",
                  "transition-all duration-300"
                )}
              >
                <Sparkles className="w-5 h-5" />
                Submit Survey
              </button>
            </div>
          </SurveyCard>
        )}
      </div>
    </form>
  )
}

function NavigationButtons({
  onPrev,
  onNext,
}: {
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="flex items-center justify-between pt-8 mt-8 border-t border-[#E880B9]/20">
      <button
        type="button"
        onClick={onPrev}
        className={cn(
          "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium",
          "bg-white/60 text-foreground border-2 border-white/50",
          "hover:bg-white/80 hover:border-[#E880B9]/30",
          "transition-all duration-300"
        )}
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <button
        type="button"
        onClick={onNext}
        className={cn(
          "inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold",
          "bg-gradient-to-r from-[#E880B9] to-[#6BD0C6] text-white",
          "shadow-lg shadow-[#E880B9]/30",
          "hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]",
          "transition-all duration-300"
        )}
      >
        Continue
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  )
}
