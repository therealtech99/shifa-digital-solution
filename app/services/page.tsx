import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ServicesHero from '@/components/services/ServicesHero'
import ServicesList from '@/components/services/ServicesList'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Website development, Android apps, e-commerce, custom software, UI/UX, and maintenance — with live project proof from Shifa Digital Solution.',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <ServicesHero />
      <ServicesList />
      <Footer />
    </main>
  )
}
