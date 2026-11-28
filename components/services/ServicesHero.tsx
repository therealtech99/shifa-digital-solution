'use client'

import { motion } from 'framer-motion'

export default function ServicesHero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-mist-glow">
      <div className="container-custom">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-label"
          >
            Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.65 }}
            className="font-display text-4xl md:text-6xl font-bold text-ink mt-4 mb-5 leading-tight"
          >
            What we build.
            <span className="text-ink/35"> With proof.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.65 }}
            className="text-lg md:text-xl text-ink-mute"
          >
            Websites, Android apps, e-commerce, custom software, design, and support —
            each offer linked to live work you can open.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
