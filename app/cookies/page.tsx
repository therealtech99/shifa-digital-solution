import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie policy for Shifa Digital Solution.',
}

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <article className="container-custom pt-32 pb-20 max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-ink mb-6">Cookie Policy</h1>
        <div className="space-y-5 text-ink-mute leading-relaxed">
          <p>Last updated: November 28, 2026</p>
          <p>
            This website may use cookies and similar technologies to keep the site secure and
            understand aggregate traffic.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Essential cookies</h2>
          <p>
            Required for basic operation, security, and form submissions. These cannot be disabled
            without breaking core features.
          </p>

          <h2 className="font-display text-2xl font-bold text-ink pt-2">Analytics cookies</h2>
          <p>
            Optional analytics may measure visits and page performance in aggregate. You can
            control or block non-essential cookies through your browser settings. Blocking some
            cookies may affect site functionality.
          </p>

          <p>
            Contact:{' '}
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
