'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-teal text-white">
      <div className="noise-overlay opacity-[0.08] mix-blend-soft-light" />
      <div className="absolute -left-20 top-0 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -right-16 bottom-0 w-80 h-80 rounded-full bg-ink/20 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl"
        >
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.02]">
            Tell us what
            <br />
            to build.
          </h2>
          <p className="text-lg md:text-xl text-white/75 mb-10 max-w-xl leading-relaxed">
            Website, app, or custom software — share your requirement and we’ll reply with a clear next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-ink font-semibold rounded-sm hover:bg-ink hover:text-white transition-colors"
            >
              Get a quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="https://wa.me/919234578836"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/35 text-white font-semibold rounded-sm hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
