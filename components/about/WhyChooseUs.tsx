'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const features = [
  {
    n: '01',
    title: 'Live work first',
    description:
      'You can open real sites and a published Android app before you decide — not stock mockups.',
  },
  {
    n: '02',
    title: 'Clear delivery',
    description:
      'Scope, timeline, and WhatsApp access. We define success before pixels and ship in stages.',
  },
  {
    n: '03',
    title: 'Built for SMEs',
    description:
      'Catalogs, dealer flows, admissions, UPI, and operations tools shaped for Indian businesses.',
  },
  {
    n: '04',
    title: 'Registered business',
    description:
      'MSME registered (UDYAM-JH-08-0045200) with a Bangalore office and direct phone support.',
  },
]

export default function WhyChooseUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding bg-mist">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14 max-w-2xl"
        >
          <span className="section-label">Why Shifa</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-5 text-ink leading-[1.05]">
            Accountable delivery.
            <span className="text-ink/35"> No vanity claims.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.07, duration: 0.55 }}
              className="bg-white border border-ink/10 p-8 min-h-[180px] flex flex-col justify-between"
            >
              <span className="font-display text-4xl text-teal/25 font-bold">{feature.n}</span>
              <div>
                <h3 className="font-display text-xl font-bold text-ink mb-2">{feature.title}</h3>
                <p className="text-ink-mute text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
