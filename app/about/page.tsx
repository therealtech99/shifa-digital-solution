import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AboutHero from '@/components/about/AboutHero'
import VisionMission from '@/components/about/VisionMission'
import WhyChooseUs from '@/components/about/WhyChooseUs'
import ProcessFlow from '@/components/about/ProcessFlow'
import Studio from '@/components/about/Studio'
import CTA from '@/components/home/CTA'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Shifa Digital Solution — Bangalore studio building websites, Android apps, and custom software for Indian SMEs. MSME registered UDYAM-JH-08-0045200.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <AboutHero />
      <VisionMission />
      <WhyChooseUs />
      <ProcessFlow />
      <Studio />
      <CTA />
      <Footer />
    </main>
  )
}
