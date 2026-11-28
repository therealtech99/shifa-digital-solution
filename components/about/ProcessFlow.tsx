'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Goals, workflows, and constraints — we define success before pixels.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Interfaces and flows validated with you, not guesswork.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Clean code for websites, apps, and custom business modules.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Deploy, train your team, and go live with monitoring in place.',
  },
  {
    number: '05',
    title: 'Support',
    description: 'Fixes, updates, and improvements so the system keeps earning.',
  },
]

export default function ProcessFlow() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-ink text-white">
      <div className="noise-overlay opacity-[0.08] mix-blend-soft-light" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase text-teal-soft mb-5">
            <span className="w-7 h-px bg-current" />
            How we work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.05]">
            From brief to
            <span className="text-white/40"> live system.</span>
          </h2>
        </motion.div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              className="grid grid-cols-[64px_1fr] md:grid-cols-[100px_1fr_1.2fr] gap-4 md:gap-8 py-8 items-start"
            >
              <span className="font-display text-teal-soft text-lg font-bold">{step.number}</span>
              <h3 className="font-display text-2xl font-bold">{step.title}</h3>
              <p className="text-white/60 leading-relaxed md:col-start-3">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
