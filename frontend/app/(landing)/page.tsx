'use client'

import { useEffect } from 'react'
import '@/app/landing.css'

import { LandingNav }       from '@/component/landing/LandingNav'
import { HeroSection }      from '@/component/landing/HeroSection'
import { DemoSection }      from '@/component/landing/DemoSection'
import { FeaturesSection }  from '@/component/landing/FeaturesSection'
import { PricingSection }   from '@/component/landing/PricingSection'
import { AboutSection }     from '@/component/landing/AboutSection'
import { FaqSection }       from '@/component/landing/FaqSection'
import { CtaSection, LandingFooter } from '@/component/landing/CtaSection'
import { HowItWorksSection } from '@/component/landing/HowSection'

export default function LandingPage() {
  /* Scroll-reveal observer */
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