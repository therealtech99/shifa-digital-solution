'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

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
    description: 'Clean, scalable code for websites, apps, and custom business modules.',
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

export default function ProcessSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const lineScale = useTransform(scrollYProgress, [0.15, 0.85], [0, 1])

  return (
    <section ref={ref} className="section-padding bg-ink text-white relative overflow-hidden">
      <div className="noise-overlay opacity-[0.08] mix-blend-soft-light" />
      <div className="container-custom relative z-10">
        <div className="mb-16 max-w-2xl">
          <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase text-teal-soft mb-5">
            <span className="w-7 h-px bg-current" />
            How we build
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">
            From brief to
            <br />
            <span className="text-white/40">live system.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] md:left-[27px] top-2 bottom-2 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[19px] md:left-[27px] top-2 origin-top w-px h-[calc(100%-16px)] bg-teal-soft"
          />

          <div className="space-y-10 md:space-y-14">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                className="grid grid-cols-[40px_1fr] md:grid-cols-[56px_200px_1fr] gap-4 md:gap-8 items-start"
              >
                <div className="relative z-10 w-10 h-10 md:w-14 md:h-14 rounded-full bg-ink border border-white/20 flex items-center justify-center font-display text-sm md:text-base text-teal-soft">
                  {step.number}
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold pt-1.5 md:pt-3">
                  {step.title}
                </h3>
                <p className="text-white/55 md:pt-4 text-base md:text-lg leading-relaxed max-w-xl">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
