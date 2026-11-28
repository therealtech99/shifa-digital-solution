import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ServiceDetail from '@/components/services/ServiceDetail'
import { getService, getServiceProjects, serviceSlugs } from '@/lib/services'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug)
  if (!service) return { title: 'Service' }
  return {
    title: service.title,
    description: service.description,
  }
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug)
  if (!service) notFound()

  const relatedProjects = getServiceProjects(params.slug)

  return (
    <main className="min-h-screen bg-mist">
      <Header />
      <ServiceDetail service={service} relatedProjects={relatedProjects} />
      <Footer />
    </main>
  )
}
