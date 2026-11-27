import { Navbar } from '@/components/layouts/navbar'
import { Footer } from '@/components/layouts/footer'
import { HeroSection } from '@/components/home/hero-section'
import { ImigongoBand } from '@/components/home/imigongo-band'
import { FeaturedShowcase } from '@/components/home/featured-showcase'
import { Destinations } from '@/components/home/destinations'
import { HowItWorks } from '@/components/home/how-it-works'
import { ServicesHighlight } from '@/components/home/services-highlight'

export const revalidate = 3600 // Revalidate every hour

export default async function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <HeroSection />
      <ImigongoBand />
      <FeaturedShowcase />
      <Destinations />
      <HowItWorks />
      <ServicesHighlight />
      <Footer />
    </main>
  )
}
