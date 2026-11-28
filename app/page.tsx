import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PortfolioHero from '@/components/portfolio/PortfolioHero'
import FeaturedProject from '@/components/portfolio/FeaturedProject'
import PortfolioGrid from '@/components/portfolio/PortfolioGrid'
import ServicesOverview from '@/components/home/ServicesOverview'
import ProcessSection from '@/components/home/ProcessSection'
import Proof from '@/components/home/Proof'
import CTA from '@/components/home/CTA'
import { projects } from '@/lib/projects'

export default function Home() {
  const featuredProject = projects[0]

  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <PortfolioHero variant="home" />
      <FeaturedProject project={featuredProject} />
      <PortfolioGrid />
      <ServicesOverview />
      <ProcessSection />
      <Proof />
      <CTA />
      <Footer />
    </main>
  )
}
