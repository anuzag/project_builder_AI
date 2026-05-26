import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '@/features/landing/components/Navbar'
import { HeroSection } from '@/features/landing/components/HeroSection'
import { FeaturesSection } from '@/features/landing/components/FeaturesSection'
import { HowItWorks } from '@/features/landing/components/HowItWorks'
import { PricingSection } from '@/features/landing/components/PricingSection'
import { Footer } from '@/features/landing/components/Footer'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary/20">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <PricingSection />
      </main>
      <Footer />
    </div>
  )
}
