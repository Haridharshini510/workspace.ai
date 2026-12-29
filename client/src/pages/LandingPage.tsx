import { useEffect } from 'react'
import { landingSections as show } from '@/lib/landing-config'
import '@/styles/tokens.css'
import '@/styles/landing.css'
import { LandingNav } from '@/components/landing/LandingNav'
import { HeroSection } from '@/components/landing/HeroSection'
import { MarqueeTicker } from '@/components/landing/MarqueeTicker'
import { ProblemSection } from '@/components/landing/ProblemSection'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { UseCasesSection } from '@/components/landing/UseCasesSection'
import { ProcessSection } from '@/components/landing/ProcessSection'
import { ResultsSection } from '@/components/landing/ResultsSection'
import { ExamplesSection } from '@/components/landing/ExamplesSection'
import { ToolsSection } from '@/components/landing/ToolsSection'
import { TestimonialsSection } from '@/components/landing/TestimonialsSection'
import { PricingSection } from '@/components/landing/PricingSection'
import { FaqSection } from '@/components/landing/FaqSection'
import { CtaSection } from '@/components/landing/CtaSection'
import { Footer } from '@/components/landing/Footer'
import { useReveal } from '@/components/landing/motion'

export default function LandingPage() {
  useReveal()

  // A direct link can arrive before React has mounted its target section.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (!target?.closest('.lp')) return
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === hash) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="lp">
      <div className="frame" aria-hidden="true" />

      <LandingNav />
      <main>
        {(show.hero || show.marquee) && (
          <div className="hero-scene">
            {show.hero && <div className="hero-sky" aria-hidden="true" />}
            {show.hero && <HeroSection />}
            {show.marquee && <MarqueeTicker />}
          </div>
        )}
        {show.problem && <ProblemSection />}
        {show.features && <FeaturesSection />}
        {show.useCases && <UseCasesSection />}
        {show.howItWorks && <ProcessSection />}
        {show.timeline && <ResultsSection />}
        {show.examples && <ExamplesSection />}
        {show.integrations && <ToolsSection />}
        {show.testimonials && <TestimonialsSection />}
        {show.pricing && <PricingSection />}
        {show.faq && <FaqSection />}
        {show.finalCta && <CtaSection />}
      </main>
      {show.footer && <Footer />}
    </div>
  )
}
