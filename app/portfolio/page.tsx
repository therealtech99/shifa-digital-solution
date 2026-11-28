import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PortfolioHero from '@/components/portfolio/PortfolioHero'
import FeaturedProject from '@/components/portfolio/FeaturedProject'
import PortfolioGrid from '@/components/portfolio/PortfolioGrid'
import { projects } from '@/lib/projects'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Work & Portfolio',
  description:
    'Selected work by Shifa Digital Solution — Havocline, ResumeForge, Ujala Electric, VillageMart, AMLU, and more.',
}

export default function PortfolioPage() {
  const featuredProject = projects[0]

  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <PortfolioHero />
      <FeaturedProject project={featuredProject} />
      <PortfolioGrid />
      <Footer />
    </main>
  )
}
