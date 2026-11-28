'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const techCategories = [
  {
    name: 'Frontend',
    techs: [
      { name: 'React', color: '#61DAFB' },
      { name: 'Next.js', color: '#ffffff' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'Tailwind CSS', color: '#06B6D4' },
      { name: 'Framer Motion', color: '#FF4D9E' },
    ],
  },
  {
    name: 'Backend',
    techs: [
      { name: 'Node.js', color: '#68A063' },
      { name: 'Python', color: '#3776AB' },
      { name: 'Express', color: '#ffffff' },
      { name: 'GraphQL', color: '#E535AB' },
      { name: 'REST APIs', color: '#00f0ff' },
    ],
  },
  {
    name: 'Mobile',
    techs: [
      { name: 'React Native', color: '#61DAFB' },
      { name: 'Flutter', color: '#02569B' },
      { name: 'iOS', color: '#ffffff' },
      { name: 'Android', color: '#3DDC84' },
    ],
  },
  {
    name: 'Cloud & Database',
    techs: [
      { name: 'AWS', color: '#FF9900' },
      { name: 'Firebase', color: '#FFCA28' },
      { name: 'MongoDB', color: '#47A248' },
      { name: 'PostgreSQL', color: '#4169E1' },
      { name: 'Redis', color: '#DC382D' },
      { name: 'Vercel', color: '#ffffff' },
    ],
  },
]

export default function TechStack() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-neon-blue/5 to-transparent rounded-full"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Technologies We <span className="gradient-text">Master</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Battle-tested tools and frameworks we use to build scalable, high-performance digital products
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: catIndex * 0.1,
                duration: 0.7,
                ease: [0.23, 1, 0.32, 1],
              }}
            >
              <div className="glass-strong rounded-2xl p-6 h-full border border-white/5 hover:border-neon-blue/15 transition-all duration-500">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white/30 mb-6">
                  {category.name}
                </h3>
                <div className="space-y-3">
                  {category.techs.map((tech, techIndex) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        delay: catIndex * 0.1 + techIndex * 0.05 + 0.3,
                        duration: 0.4,
                      }}
                      className="flex items-center gap-3 group/tech cursor-default"
                    >
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0 group-hover/tech:scale-150 transition-transform duration-300"
                        style={{ backgroundColor: tech.color, boxShadow: `0 0 8px ${tech.color}40` }}
                      ></div>
                      <span className="text-white/60 text-sm font-medium group-hover/tech:text-white transition-colors duration-300">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
