'use client'

import { useEffect } from 'react'
import '@/app/landing.css'

import { LandingNav }            from '@/component/landing/LandingNav'
import { HeroSection }           from '@/component/landing/HeroSection'

import { FeaturesSection }       from '@/component/landing/FeaturesSection'
import { AboutSection }          from '@/component/landing/AboutSection'
import { FaqSection }            from '@/component/landing/FaqSection'
import { CtaSection, LandingFooter } from '@/component/landing/CtaSection'
import { DemoSection } from '@/component/landing/DemoSection'
import { HowItWorksSection } from '@/component/landing/HowSection'
import { PricingSection } from '@/component/landing/PricingSection'

export default function HomePage() {
  // Scroll-reveal — runs once on mount, cleans up on unmount
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    // .landing scopes all landing.css rules — keeps them away from the chat app
    <div className="landing">
      <LandingNav />
      <HeroSection />
      <DemoSection />
      <FeaturesSection />
      <HowItWorksSection />
      <PricingSection />
      <AboutSection />
      <FaqSection />
      <CtaSection />
      <LandingFooter />
    </div>
  )
}