import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Shifa Digital Solution — how we collect and use enquiry data.',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <article className="container-custom pt-32 pb-20 max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Privacy Policy</h1>
        <div className="space-y-5 text-ink-mute leading-relaxed">
          <p>Last updated: November 28, 2026</p>
          <p>
            Shifa Digital Solution (“we”, “us”) operates shifadigitalsolution.in and related
            services. This policy explains what personal data we collect when you contact us or
            use this website, and how we use it.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Data we collect</h2>
          <p>
            When you submit a contact form, book an appointment, message on WhatsApp, call, or
            email us, we may collect: name, email, phone number, company name, service interest,
            preferred meeting time, and project details you choose to share.
          </p>
          <p>
            Technical data such as IP address, browser type, and basic usage analytics may be
            processed by our hosting and analytics providers to keep the site secure and
            understand aggregate traffic.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">How we use data</h2>
          <p>
            We use your information to respond to enquiries, schedule consultations, prepare
            proposals, deliver contracted work, and improve our services. We do not sell personal
            information.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Processors & retention</h2>
          <p>
            We may use trusted processors (hosting, email delivery, maps, analytics) to operate
            this website. Data is retained only as long as needed for the enquiry, project, legal
            obligations, or legitimate business records — typically up to 24 months for unconverted
            leads unless a longer period is required by contract or law.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Your rights</h2>
          <p>
            You may request access, correction, or deletion of personal data we hold about you,
            subject to applicable Indian law including the Digital Personal Data Protection Act,
            2023 where it applies. Contact us using the details below.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Contact</h2>
          <p>
            Privacy requests:{' '}
            <a href="mailto:info@shifadigitalsolution.in" className="text-teal underline">
              info@shifadigitalsolution.in
            </a>{' '}
            or +91 9234578836. Office: 6th Cross, RMV 2nd Stage, Puttaiah Compound, Bangalore
            560094.
          </p>
        </div>
      </article>
      <Footer />
    </main>
  )
}
