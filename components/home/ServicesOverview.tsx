'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const offers = [
  {
    n: '01',
    title: 'Business websites',
    description: 'Brand-led sites that convert enquiries — not brochure templates.',
    href: '/services/website-development',
  },
  {
    n: '02',
    title: 'Mobile apps',
    description: 'Android products for ordering, ops, and customer engagement — live on Google Play.',
    href: '/services/mobile-app-development',
  },
  {
    n: '03',
    title: 'E-commerce',
    description: 'Catalogs, dealer flows, and storefronts shaped to how you sell.',
    href: '/services/ecommerce',
  },
  {
    n: '04',
    title: 'Custom software',
    description: 'SaaS tools and business workflows — ERP/CRM modules scoped when the process is clear.',
    href: '/services/custom-software',
  },
]

export default function ServicesOverview() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -right-24 top-20 w-[420px] h-[420px] rounded-full bg-teal/[0.06] blur-3xl pointer-events-none" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-2xl"
        >
          <span className="section-label">What we build</span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mt-5 text-ink leading-[1.05]">
            Four offers.
            <span className="text-ink/35"> Clear outcomes.</span>
          </h2>
        </motion.div>

        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.07, duration: 0.55 }}
            >
              <Link
                href={offer.href}
                className="group grid grid-cols-[64px_1fr_auto] md:grid-cols-[100px_1.2fr_1fr_auto] gap-4 md:gap-8 items-center py-8 md:py-10"
              >
                <span className="font-display text-teal/80 text-lg font-bold">{offer.n}</span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-ink group-hover:text-teal transition-colors">
                  {offer.title}
                </h3>
                <p className="hidden md:block text-ink-mute leading-relaxed">{offer.description}</p>
                <span className="w-11 h-11 border border-ink/15 rounded-full flex items-center justify-center group-hover:bg-teal group-hover:border-teal group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <p className="md:hidden col-span-3 text-ink-mute text-sm -mt-1">
                  {offer.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
