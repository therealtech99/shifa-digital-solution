import { Suspense } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactHero from '@/components/contact/ContactHero'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'
import MapSection from '@/components/contact/MapSection'
import ContactFormSelector from '@/components/contact/ContactFormSelector'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Shifa Digital Solution in Bangalore — WhatsApp, phone, email, or book a free appointment for websites, apps, and custom software.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <ContactHero />
      <div className="bg-mist">
        <div className="container-custom py-16">
          <div className="grid md:grid-cols-2 gap-12">
            <Suspense fallback={<ContactForm />}>
              <ContactFormSelector />
            </Suspense>
            <ContactInfo />
          </div>
        </div>
      </div>
      <MapSection />
      <Footer />
    </main>
  )
}
