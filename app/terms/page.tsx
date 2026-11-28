import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for Shifa Digital Solution website and client engagements.',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <article className="container-custom pt-32 pb-20 max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Terms of Service</h1>
        <div className="space-y-5 text-ink-mute leading-relaxed">
          <p>Last updated: November 28, 2026</p>
          <p>
            By using shifadigitalsolution.in and engaging Shifa Digital Solution, you agree to
            these terms. Project scope, timelines, fees, and deliverables are defined in written
            proposals or contracts for each engagement.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Website use</h2>
          <p>
            Website content is for general information. Portfolio links point to client or studio
            work; third-party sites remain under their own terms. Do not misuse forms, scrape the
            site, or attempt unauthorized access.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Services & IP</h2>
          <p>
            Deliverables, intellectual property, payment schedules, and warranties are governed by
            the signed agreement for your project. Until full payment as agreed, we may retain
            rights necessary to complete or reclaim unfinished work.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Liability</h2>
          <p>
            To the extent permitted by law, we are not liable for indirect or consequential losses
            arising from use of this website. Project liability caps are set in the relevant
            contract.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Governing law</h2>
          <p>
            These terms are governed by the laws of India. Disputes are subject to the exclusive
            jurisdiction of courts in Bangalore, Karnataka, unless a project contract specifies
            otherwise.
          </p>

          <p>
            Questions:{' '}
            <a href="mailto:info@shifadigitalsolution.in" className="text-teal underline">
              info@shifadigitalsolution.in
            </a>
          </p>
        </div>
      </article>
      <Footer />
    </main>
  )
}
