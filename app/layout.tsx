import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import FloatingActionButtons from '@/components/common/FloatingActionButtons'

const display = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700', '800'],
})

const body = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shifadigitalsolution.in'

export const metadata: Metadata = {
  title: {
    default: 'Shifa Digital Solution | Websites, Apps & Custom Software',
    template: '%s | Shifa Digital Solution',
  },
  description:
    'Software that runs your business. Websites, Android apps, e-commerce, and custom systems for Indian SMEs — built by Shifa Digital Solution, Bangalore.',
  keywords:
    'digital agency Bangalore, website development, Android app development, e-commerce, custom software India',
  authors: [{ name: 'SHIFA DIGITAL SOLUTION' }],
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'Shifa Digital Solution | Websites, Apps & Custom Software',
    description:
      'Software that runs your business. Websites, apps, and custom systems for Indian SMEs.',
    type: 'website',
    url: siteUrl,
    siteName: 'SHIFA DIGITAL SOLUTION',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shifa Digital Solution | Websites, Apps & Custom Software',
    description:
      'Software that runs your business. Websites, apps, and custom systems for Indian SMEs.',
  },
  alternates: {
    canonical: siteUrl,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans bg-mist text-ink">
        {children}
        <FloatingActionButtons />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#FFFFFF',
              color: '#12151A',
              border: '1px solid rgba(18, 21, 26, 0.1)',
            },
          }}
        />
      </body>
    </html>
  )
}
