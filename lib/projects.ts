export interface Project {
  id: number
  title: string
  category: string
  image?: string
  description: string
  tags: string[]
  link: string
  result: string
  client: string
  year: string
  featured?: boolean
  accent: string
}

/** Show only custom domains in UI — hide vercel.app / preview hosts */
export function getDisplayDomain(link: string): string | null {
  try {
    const host = new URL(link).hostname.replace(/^www\./, '')
    if (host === 'play.google.com') return 'Google Play'
    if (
      host.endsWith('.vercel.app') ||
      host.endsWith('.netlify.app') ||
      host.endsWith('.pages.dev') ||
      host === 'localhost'
    ) {
      return 'Live demo'
    }
    return host
  } catch {
    return null
  }
}

export function getProjectCta(link: string, fallback = 'Visit live site'): string {
  try {
    if (new URL(link).hostname === 'play.google.com') return 'View on Google Play'
  } catch {
    return fallback
  }
  return fallback
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Havocline Ventures',
    category: 'Web Development',
    image: '/portfolio/havocline.jpg',
    description:
      'Corporate website for sports infrastructure — turf, courts, prefab, consulting, and turnkey facility delivery with a clear process-led B2B story.',
    tags: ['Next.js', 'B2B', 'Multi-page'],
    link: 'https://www.havoclinesolutions.com/',
    result: 'Live sports-infra brand site',
    client: 'Sports infrastructure — India',
    year: '2025',
    featured: true,
    accent: '#0F766E',
  },
  {
    id: 2,
    title: 'ResumeForge',
    category: 'SaaS',
    image: '/portfolio/resumeforge.jpg',
    description:
      'India-focused resume builder with templates, local-first drafts, assisted writing, and UPI-ready PDF unlock pricing.',
    tags: ['Product', 'UPI', 'PDF'],
    link: 'https://resume4u.in/',
    result: 'Live product with UPI unlock',
    client: 'Career / EdTech — India',
    year: '2025',
    featured: true,
    accent: '#B45309',
  },
  {
    id: 8,
    title: 'VillageMart',
    category: 'Mobile App',
    image: '/portfolio/villagemart.jpg',
    description:
      'Android grocery app on Google Play: catalog, cart, saved addresses, cash on delivery, UPI, and order tracking. Built by Shifa Digital Solution (Play Console publisher: shifa studio), v1.0.12.',
    tags: ['Android', 'Google Play', 'UPI'],
    link: 'https://play.google.com/store/apps/details?id=com.villagemart.app',
    result: '1,000+ downloads · 5.0 from 21 reviews',
    client: 'Grocery delivery — Jharkhand (studio also serves Bangalore)',
    year: '2026',
    featured: true,
    accent: '#15803D',
  },
  {
    id: 3,
    title: 'Ujala Electric',
    category: 'E-commerce',
    image: '/portfolio/ujala-electric.jpg',
    description:
      'Brand and product catalog site for ceiling, stand, and wall fans with dealer partnership CTAs and WhatsApp-led sales.',
    tags: ['Catalog', 'Dealer', 'WhatsApp'],
    link: 'https://www.ujalaelectric.com/',
    result: 'Product + dealer enquiry flow',
    client: 'Fan manufacturing brand — India',
    year: '2025',
    featured: true,
    accent: '#1D4ED8',
  },
  {
    id: 4,
    title: 'Sarada Rice',
    category: 'E-commerce',
    image: '/portfolio/sarada-rice.jpg',
    description:
      'Brand, products, dealership, and authenticity site for Maa Sarada Rice Mills — premium rice portfolio with bilingual storytelling.',
    tags: ['Brand', 'FMCG', 'Dealership'],
    link: 'https://sarada-web.vercel.app/',
    result: 'Rice brand + dealer platform (custom domain pending)',
    client: 'Maa Sarada Rice Mills — India',
    year: '2025',
    featured: true,
    accent: '#9A3412',
  },
  {
    id: 5,
    title: 'Senior Modern Public School',
    category: 'Education',
    image: '/portfolio/smps-school.jpg',
    description:
      'CBSE school website for Nursery to Class VIII — admissions, facilities, gallery, portals, and parent enquiry flows.',
    tags: ['School', 'Admissions', 'Portals'],
    link: 'https://frontend-weld-nu-14.vercel.app/',
    result: 'School + admission site (custom domain pending)',
    client: 'SMPS — Manpur Chowk Pihra, Jharkhand',
    year: '2025',
    featured: true,
    accent: '#1E3A5F',
  },
  {
    id: 6,
    title: 'Jewel Affairs',
    category: 'E-commerce',
    image: '/portfolio/jewel-affairs.jpg',
    description:
      'Luxury jewelry storefront for fine jewelry, diamonds, and gemstones — search, wishlist, and cart-ready shopping experience.',
    tags: ['Luxury', 'E-commerce', 'Catalog'],
    link: 'https://jewel-affairs.vercel.app/',
    result: 'Jewelry commerce site (custom domain pending)',
    client: 'Jewel Affairs',
    year: '2025',
    accent: '#A16207',
  },
  {
    id: 7,
    title: 'FIN SCOPE SBD',
    category: 'Fintech',
    image: '/portfolio/fin-scope.jpg',
    description:
      'PAN India loan consultancy platform with EMI estimator, loan products, connector network, and apply workflows.',
    tags: ['Loans', 'EMI tools', 'Connectors'],
    link: 'https://fin-scope-sbd.vercel.app/',
    result: 'Loan consultancy platform (custom domain pending)',
    client: 'FIN SCOPE SBD — Pune',
    year: '2025',
    featured: true,
    accent: '#0F172A',
  },
  {
    id: 9,
    title: 'AMLU Architecture',
    category: 'Web Development',
    image: '/portfolio/amlu.jpg',
    description:
      'Architecture and interior design studio site spanning Türkiye, Saudi Arabia, and Egypt — portfolio, team, and enquiry.',
    tags: ['Portfolio', 'Studio', 'International'],
    link: 'https://amlu.vercel.app/',
    result: 'International studio presence (custom domain pending)',
    client: 'Architecture & interiors',
    year: '2025',
    accent: '#44403C',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
