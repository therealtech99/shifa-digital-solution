'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'

export default function Studio() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end"
        >
          <div>
            <span className="section-label">Studio</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-5 text-ink leading-[1.05] mb-5">
              Shifa Digital Solution
            </h2>
            <p className="text-ink-mute text-lg leading-relaxed max-w-xl">
              A Bangalore-based digital studio building websites, Android apps, and custom
              software for Indian SMEs. MSME registered in Jharkhand
              (UDYAM-JH-08-0045200) with delivery across manufacturing, retail, education,
              and services.
            </p>
          </div>
          <div className="border border-ink/10 bg-mist p-8 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-mute mb-1">Office</p>
              <p className="text-ink font-medium">
                6th Cross, RMV 2nd Stage, Puttaiah Compound, Bangalore 560094
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-mute mb-1">Direct line</p>
              <a href="tel:+919234578836" className="text-teal font-semibold hover:underline">
                +91 9234578836
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-mute mb-1">WhatsApp</p>
              <Link
                href="https://wa.me/919234578836"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal font-semibold hover:underline"
              >
                Message the studio
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
