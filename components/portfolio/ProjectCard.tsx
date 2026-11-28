'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { getDisplayDomain, getProjectCta, type Project } from '@/lib/projects'

interface ProjectCardProps {
  project: Project
  index: number
  size?: 'large' | 'normal'
}

export default function ProjectCard({ project, index, size = 'normal' }: ProjectCardProps) {
  const isLarge = size === 'large'
  const displayDomain = getDisplayDomain(project.link)

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
      className={`group relative ${isLarge ? 'md:col-span-2' : ''}`}
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full border border-ink/10 bg-white overflow-hidden card-hover-lift"
      >
        <div className="browser-mockup border-0 rounded-none border-b border-ink/10">
          <div className="browser-mockup-bar">
            <div className="browser-mockup-dot bg-ink/25" />
            <div className="browser-mockup-dot bg-ink/20" />
            <div className="browser-mockup-dot bg-ink/15" />
            {displayDomain && (
              <div className="flex-1 mx-3">
                <div className="h-5 max-w-[220px] rounded-full bg-mist px-3 flex items-center">
                  <span className="text-[10px] text-ink-mute truncate">{displayDomain}</span>
                </div>
              </div>
            )}
          </div>

          <div
            className={`relative overflow-hidden bg-mist ${
              isLarge ? 'h-64 md:h-80' : 'h-52 md:h-60'
            }`}
          >
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                className={`object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.06] ${
                  project.category === 'Mobile App' ? 'object-center' : 'object-top'
                }`}
                sizes={isLarge ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
              />
            ) : (
              <div
                className="absolute inset-0 flex items-end p-6"
                style={{
                  background: `linear-gradient(145deg, ${project.accent} 0%, ${project.accent}99 40%, #F3F1EC 100%)`,
                }}
              >
                <span className="font-display text-6xl font-bold text-white/90">
                  {project.title.charAt(0)}
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100" />
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-wider text-teal font-medium">
              {project.category}
            </span>
            <ArrowUpRight className="w-4 h-4 text-ink/25 group-hover:text-teal transition-colors" />
          </div>
          <h3 className="font-display text-xl font-bold text-ink mb-2 group-hover:text-teal transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-ink-mute mb-3 line-clamp-2">{project.description}</p>
          <p className="text-sm font-medium text-teal mb-3">{project.result}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-mist text-ink-mute border border-ink/5"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-ink-soft">
            <ExternalLink className="w-3.5 h-3.5" />
            {getProjectCta(project.link)}
          </div>
        </div>
      </a>
    </motion.div>
  )
}

export type { Project }
