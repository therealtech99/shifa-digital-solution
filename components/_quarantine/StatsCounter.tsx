'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { FolderKanban, Users, Clock, Cpu } from 'lucide-react'

const stats = [
  { icon: FolderKanban, value: 50, suffix: '+', label: 'Projects Delivered', detail: 'Across 6+ industries', color: 'from-neon-blue to-cyan-400' },
  { icon: Users, value: 30, suffix: '+', label: 'Happy Clients', detail: 'Startups to enterprises', color: 'from-neon-purple to-pink-500' },
  { icon: Clock, value: 3, suffix: '+', label: 'Years Experience', detail: 'Building digital products', color: 'from-cyan-400 to-blue-500' },
  { icon: Cpu, value: 15, suffix: '+', label: 'Technologies', detail: 'Modern tech stack', color: 'from-green-400 to-emerald-500' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true })

  useEffect(() => {
    if (inView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [inView, value])

  return (
    <span ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text tabular-nums">
      {count}{suffix}
    </span>
  )
}

export default function StatsCounter() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-purple/5"></div>
        <div className="absolute inset-0 grid-pattern opacity-30"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-white/80 text-lg font-medium mt-3">{stat.label}</p>
                <p className="text-white/40 text-sm mt-1">{stat.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
