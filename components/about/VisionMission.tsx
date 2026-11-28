'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function VisionMission() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65 }}
            className="border border-ink/10 bg-mist p-8 md:p-10"
          >
            <span className="section-label">Mission</span>
            <h2 className="font-display text-3xl font-bold text-ink mt-4 mb-4">
              Software Indian SMEs can run every day.
            </h2>
            <p className="text-ink-mute text-lg leading-relaxed">
              We design and ship websites, apps, and custom business systems that match how
              shops, factories, schools, and service teams actually work — clear scope, live
              links, and support after launch.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.65 }}
            className="border border-ink/10 bg-mist p-8 md:p-10"
          >
            <span className="section-label">Approach</span>
            <h2 className="font-display text-3xl font-bold text-ink mt-4 mb-4">
              Proof over promises.
            </h2>
            <p className="text-ink-mute text-lg leading-relaxed">
              We lead with work you can open — brand sites, catalogs, and a live Google Play
              grocery app. Custom ERP or CRM is scoped only when the workflow is clear and
              we can deliver a real system, not a brochure claim.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
