'use client'

import { motion } from 'framer-motion'

export default function ContactHero() {
  return (
    <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-mist-glow">
      <div className="container-custom">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-label"
        >
          Contact
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.65 }}
          className="font-display text-4xl md:text-6xl font-bold text-ink mt-4 mb-4"
        >
          Get in touch
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.65 }}
          className="text-lg md:text-xl text-ink-mute max-w-2xl"
        >
          Tell us what you need — website, Android app, e-commerce, or custom software. We’ll
          reply with a clear next step.
        </motion.p>
      </div>
    </section>
  )
}
