'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { featuredProjects, getDisplayDomain, getProjectCta, projects } from '@/lib/projects'

export default function FeaturedWork() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const curated = (featuredProjects.length >= 5 ? featuredProjects : projects)
    .filter((p) => p.image)
    .slice(0, 5)
  const [featured, ...rest] = curated
  const side = rest.slice(0, 4)

  return (
    <section ref={ref} className="section-padding bg-mist relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <span className="section-label">Selected work</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mt-5 text-ink leading-[1.05]">
              Built in public.
              <br />
              <span className="text-ink/40">Open the live links.</span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-teal font-semibold group text-lg"
          >
            View all work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {featured && (
            <motion.a
              href={featured.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="group lg:col-span-7 relative overflow-hidden bg-ink min-h-[360px] md:min-h-[520px]"
            >
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={`${featured.title} hero`}
                  fill
                  className={`object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-105 ${
                    featured.category === 'Mobile App' ? 'object-center' : 'object-top'
                  }`}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs uppercase tracking-[0.18em] text-white/60">
                    {featured.category}
                    {getDisplayDomain(featured.link)
                      ? ` · ${getDisplayDomain(featured.link)}`
                      : ''}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs bg-white text-ink px-3 py-1.5 font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    {getProjectCta(featured.link, 'Open live site')}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h3 className="font-display text-3xl md:text-5xl font-bold text-white mb-2">
                  {featured.title}
                </h3>
                <p className="text-white/70 max-w-lg">{featured.result}</p>
              </div>
            </motion.a>
          )}

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {side.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.12 + index * 0.08, duration: 0.7 }}
                className="group relative overflow-hidden bg-white border border-ink/10 min-h-[180px] md:min-h-[240px]"
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={`${project.title} hero`}
                    fill
                    className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                      project.category === 'Mobile App' ? 'object-center' : 'object-top'
                    }`}
                    sizes="(max-width: 1024px) 50vw, 40vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[11px] uppercase tracking-wider text-white/60">
                    {project.category}
                  </span>
                  <div className="flex items-end justify-between gap-3 mt-1">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
                      <p className="text-white/65 text-sm mt-1 line-clamp-1">{project.result}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-white shrink-0 mb-1" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
