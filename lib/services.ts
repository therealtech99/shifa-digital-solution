import { projects, type Project } from '@/lib/projects'

export interface ServiceDef {
  slug: string
  title: string
  short: string
  description: string
  features: string[]
  techStack: string[]
  outcomes: string[]
  /** Project titles matched from lib/projects.ts */
  projectTitles: string[]
}

export const services: ServiceDef[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    short: 'Brand-led sites that convert enquiries — not brochure templates.',
    description:
      'Custom multi-page websites for manufacturers, schools, studios, and service businesses. Clear structure, fast load, SEO basics, and WhatsApp or form CTAs that match how Indian SMEs sell.',
    features: [
      'Custom design & responsive build',
      'Service / product storytelling',
      'Enquiry forms & WhatsApp CTAs',
      'SEO-friendly structure',
      'CMS-ready content sections',
      'Hosting & go-live support',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    outcomes: [
      'A live site clients can open on day one',
      'Clear next step for visitors (call, form, WhatsApp)',
      'Pages that match your real offers',
    ],
    projectTitles: [
      'Havocline Ventures',
      'Senior Modern Public School',
      'AMLU Architecture',
      'FIN SCOPE SBD',
      'ResumeForge',
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    short: 'Android products for ordering, ops, and customer engagement.',
    description:
      'We ship Android apps you can install from Google Play — catalog, cart, payments, and order tracking. VillageMart is live proof. iOS is scoped only when the product needs both stores.',
    features: [
      'Android app design & build',
      'Catalog, cart & checkout flows',
      'UPI, COD & order tracking',
      'OTP / account login',
      'Play Store listing support',
      'Post-launch fixes & updates',
    ],
    techStack: ['Android', 'React Native', 'Firebase'],
    outcomes: [
      'A published Play Store listing',
      'Order and payment flows that work on real devices',
      'Support after the first release',
    ],
    projectTitles: ['VillageMart'],
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce Solutions',
    short: 'Catalogs, dealer enquiry, and storefronts shaped to how you sell.',
    description:
      'Product catalogs, dealer partnership flows, and cart-ready storefronts. We build custom experiences for brands that sell via WhatsApp, dealers, or online checkout — not a one-size Shopify pitch.',
    features: [
      'Product catalog & search',
      'Dealer / wholesale enquiry CTAs',
      'Wishlist & cart-ready UX',
      'WhatsApp-led sales paths',
      'Brand storytelling pages',
      'Analytics-ready events',
    ],
    techStack: ['Next.js', 'Custom storefronts', 'Payment APIs'],
    outcomes: [
      'Products discoverable on mobile',
      'Clear path from browse to enquiry or order',
      'A brand site dealers and buyers trust',
    ],
    projectTitles: ['Ujala Electric', 'Sarada Rice', 'Jewel Affairs'],
  },
  {
    slug: 'custom-software',
    title: 'Custom Software',
    short: 'SaaS tools and business workflows scoped to your process.',
    description:
      'Custom web products and internal tools — resume products, loan enquiry platforms, and ops workflows. Full ERP or CRM is quoted only after we map your process and agree a real module plan.',
    features: [
      'Requirements & workflow mapping',
      'Custom web product build',
      'Forms, calculators & apply flows',
      'API integrations',
      'Admin / connector tools',
      'Cloud deploy & handover',
    ],
    techStack: ['Next.js', 'Node.js', 'Firebase', 'TypeScript'],
    outcomes: [
      'A tool matched to your workflow',
      'Clear admin and user paths',
      'Room to grow modules later',
    ],
    projectTitles: ['ResumeForge', 'FIN SCOPE SBD'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    short: 'Interfaces designed with your product — not a separate slide deck.',
    description:
      'Wireframes, visual design, and design systems delivered as part of the build. Every live site and app in our portfolio includes the UI we designed for that business.',
    features: [
      'User flows & wireframes',
      'Visual design systems',
      'Mobile-first layouts',
      'Prototype reviews with you',
      'Handoff into development',
      'Iteration after launch',
    ],
    techStack: ['Figma', 'Design systems', 'Prototyping'],
    outcomes: [
      'Screens that match how users buy or enquire',
      'Consistent branding across pages',
      'Fewer rebuilds during development',
    ],
    projectTitles: ['Havocline Ventures', 'VillageMart', 'Jewel Affairs'],
  },
  {
    slug: 'maintenance',
    title: 'Maintenance & Support',
    short: 'Updates, fixes, and monitoring after go-live.',
    description:
      'Keep sites and apps stable after launch — content updates, dependency patches, performance checks, and bug fixes. Support hours are agreed in the proposal; we do not claim empty 24/7 monitoring.',
    features: [
      'Bug fixes & small changes',
      'Content & catalog updates',
      'Security & dependency patches',
      'Performance checks',
      'Uptime awareness',
      'WhatsApp / email support window',
    ],
    techStack: ['CI/CD', 'Monitoring', 'Backup routines'],
    outcomes: [
      'A stable live product',
      'A named support channel',
      'Predictable monthly or ticket-based care',
    ],
    projectTitles: ['Havocline Ventures', 'Ujala Electric', 'VillageMart'],
  },
]

export function getService(slug: string): ServiceDef | undefined {
  return services.find((s) => s.slug === slug)
}

export function getServiceProjects(slug: string): Project[] {
  const service = getService(slug)
  if (!service) return []
  return service.projectTitles
    .map((title) => projects.find((p) => p.title === title))
    .filter((p): p is Project => Boolean(p))
}

export const serviceSlugs = services.map((s) => s.slug)
