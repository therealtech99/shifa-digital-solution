import Hero from '@/components/home/Hero'
import Marquee from '@/components/home/Marquee'
import FeaturedWork from '@/components/home/FeaturedWork'
import ServicesOverview from '@/components/home/ServicesOverview'
import ProcessSection from '@/components/home/ProcessSection'
import Proof from '@/components/home/Proof'
import CTA from '@/components/home/CTA'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <Hero />
      <Marquee />
      <FeaturedWork />
      <ServicesOverview />
      <ProcessSection />
      <Proof />
      <CTA />
      <Footer />
    </main>
  )
}
