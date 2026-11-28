'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/services'

export default function ServicesList() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {services.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.06, duration: 0.55 }}
            >
              <Link
                href={`/services/${service.slug}`}
                className="group grid grid-cols-[64px_1fr_auto] md:grid-cols-[100px_1.1fr_1.2fr_auto] gap-4 md:gap-8 items-center py-8 md:py-10"
              >
                <span className="font-display text-teal/80 text-lg font-bold">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-ink group-hover:text-teal transition-colors">
                  {service.title}
                </h2>
                <p className="hidden md:block text-ink-mute leading-relaxed">{service.short}</p>
                <span className="w-11 h-11 border border-ink/15 rounded-full flex items-center justify-center group-hover:bg-teal group-hover:border-teal group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
                <p className="md:hidden col-span-3 text-ink-mute text-sm -mt-1">{service.short}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.55 }}
          className="mt-14 bg-ink text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <p className="font-display text-2xl md:text-3xl font-bold mb-2">Not sure which fit?</p>
            <p className="text-white/60">Send the requirement — we reply with a clear next step.</p>
          </div>
          <Link href="/contact" className="btn-on-dark shrink-0">
            Get a quote
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
