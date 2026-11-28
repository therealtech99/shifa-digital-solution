'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { getDisplayDomain, getProjectCta, type Project } from '@/lib/projects'

interface FeaturedProjectProps {
  project: Project
}

export default function FeaturedProject({ project }: FeaturedProjectProps) {
  const displayDomain = getDisplayDomain(project.link)

  return (
    <section className="pb-8 md:pb-12 bg-mist">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
          className="group border border-ink/10 bg-white overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[280px] lg:min-h-[460px] bg-mist">
              <div className="absolute top-0 inset-x-0 z-10 browser-mockup-bar border-b border-ink/10 bg-white/90">
                <div className="browser-mockup-dot bg-ink/25" />
                <div className="browser-mockup-dot bg-ink/20" />
                <div className="browser-mockup-dot bg-ink/15" />
                {displayDomain && (
                  <div className="flex-1 mx-3">
                    <div className="h-5 max-w-[260px] rounded-full bg-mist px-3 flex items-center">
                      <span className="text-[10px] text-ink-mute truncate">{displayDomain}</span>
                    </div>
                  </div>
                )}
              </div>
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} website hero`}
                  fill
                  className="object-cover object-top pt-9 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-end p-8"
                  style={{
                    background: `linear-gradient(145deg, ${project.accent} 0%, ${project.accent}cc 45%, #F3F1EC 100%)`,
                  }}
                >
                  <span className="font-display text-7xl font-bold text-white/90">
                    {project.title.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4 text-xs uppercase tracking-wider">
                <span className="text-teal font-semibold">{project.category}</span>
                <span className="text-ink/20">·</span>
                <span className="text-ink-mute">{project.year}</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">
                {project.title}
              </h2>
              <p className="text-ink-mute text-lg mb-4 leading-relaxed">{project.description}</p>
              <p className="text-teal font-medium mb-6">{project.result}</p>
              <p className="text-sm text-ink-mute mb-8">{project.client}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-fit"
              >
                {getProjectCta(project.link)}
                <ExternalLink className="w-4 h-4" />
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
