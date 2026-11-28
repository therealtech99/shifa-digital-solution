'use client'

import { motion } from 'framer-motion'

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-mist-glow">
      <div className="container-custom">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="section-label"
          >
            About
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.65 }}
            className="font-display text-4xl md:text-6xl font-bold text-ink mt-4 mb-5 leading-tight"
          >
            Built for Indian SMEs who need systems that work.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.65 }}
            className="text-lg md:text-xl text-ink-mute"
          >
            We design and build websites, mobile apps, and custom business software — with
            live projects you can open, not template claims.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
