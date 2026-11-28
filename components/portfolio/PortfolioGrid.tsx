'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from '@/lib/projects'

const categories = ['All', 'Web Development', 'Mobile App', 'E-commerce', 'SaaS', 'Education', 'Fintech']

export default function PortfolioGrid() {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="work" className="section-padding bg-mist">
      <div className="container-custom">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`px-4 py-2 text-sm font-medium border transition-colors ${
                active === category
                  ? 'bg-teal text-white border-teal'
                  : 'bg-white text-ink-soft border-ink/10 hover:border-teal hover:text-teal'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                size={index === 0 ? 'large' : 'normal'}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
