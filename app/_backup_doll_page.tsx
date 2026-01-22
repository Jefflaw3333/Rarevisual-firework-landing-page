import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { ProductIntro } from '@/components/ProductIntro'
import { GiftingScenarios } from '@/components/GiftingScenarios'
import { WhySheWillLoveIt } from '@/components/WhySheWillLoveIt'
import { PersonalitySelector } from '@/components/PersonalitySelector'
import { Testimonials } from '@/components/Testimonials' // [NEW] Added Testimonials
import { UnboxingExperience } from '@/components/UnboxingExperience'
import { FinalCTA } from '@/components/FinalCTA'
import { Footer } from '@/components/Footer'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background font-sans selection:bg-[#D2B48C] selection:text-white">
      <Header />
      <Hero />
      <ProductIntro />
      <GiftingScenarios />
      <WhySheWillLoveIt />
      <PersonalitySelector />

      {/* Moved Reviews here */}
      <Testimonials />

      <UnboxingExperience />
      <FinalCTA />
      <Footer />
    </main>
  )
}
