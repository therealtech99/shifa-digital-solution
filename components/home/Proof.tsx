'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'

const points = [
  {
    title: 'MSME registered',
    detail:
      'UDYAM-JH-08-0045200 — government MSME registration (Jharkhand). Confirms a registered business, not a design award.',
  },
  {
    title: 'Multi-industry delivery',
    detail: 'Sports, FMCG, schools, jewelry, fintech, manufacturing, and grocery apps.',
  },
  {
    title: 'Bangalore office',
    detail:
      'Client meetings and delivery from Bangalore; WhatsApp-first support. Clear proposals. No vanity counters.',
  },
]

export default function Proof() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-mist relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-label">Trust</span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mt-5 text-ink leading-[1.05]">
            Built to be
            <span className="text-ink/35"> accountable.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              className="bg-white border border-ink/10 p-8 min-h-[200px] flex flex-col justify-between"
            >
              <span className="font-display text-5xl text-teal/25 font-bold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-ink mb-2">{point.title}</h3>
                <p className="text-ink-mute text-sm leading-relaxed">{point.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="bg-ink text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <p className="font-display text-2xl md:text-3xl font-bold mb-2">Prefer to talk first?</p>
            <p className="text-white/60">Message on WhatsApp or book a free appointment.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="https://wa.me/919234578836"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark"
            >
              WhatsApp
            </Link>
            <Link
              href="/contact?type=appointment"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-semibold rounded-sm hover:bg-white/10 transition-colors"
            >
              Book appointment
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
