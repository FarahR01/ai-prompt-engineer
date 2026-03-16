import { AboutSection } from "@/component/landing/AboutSection";
import { CtaSection, LandingFooter } from "@/component/landing/CtaSection";
import { DemoSection } from "@/component/landing/DemoSection";
import { FaqSection } from "@/component/landing/FaqSection";
import { FeaturesSection } from "@/component/landing/FeaturesSection";
import { HeroSection } from "@/component/landing/HeroSection";
import { HowSection } from "@/component/landing/HowSection";
import { LandingNav } from "@/component/landing/LandingNav";
import { PricingSection } from "@/component/landing/PricingSection";
import { ScrollRevealProvider } from "@/component/landing/ScrollRevealProvider";


export default function LandingPage() {
  return (
    <>
      <ScrollRevealProvider />
      <LandingNav />
      <main>
        <HeroSection />
        <DemoSection />
        <FeaturesSection />
        <HowSection />
        <PricingSection />
        <AboutSection />
        <FaqSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </>
  )
}
