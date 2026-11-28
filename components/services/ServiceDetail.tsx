'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CheckCircle, ExternalLink } from 'lucide-react'
import { getDisplayDomain, getProjectCta, type Project } from '@/lib/projects'
import type { ServiceDef } from '@/lib/services'

interface ServiceDetailProps {
  service: ServiceDef
  relatedProjects: Project[]
}

export default function ServiceDetail({ service, relatedProjects }: ServiceDetailProps) {
  return (
    <div className="bg-mist">
      <section className="relative pt-32 pb-14 md:pt-40 md:pb-16 bg-mist-glow">
        <div className="container-custom">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="section-label"
            >
              Service
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.65 }}
              className="font-display text-4xl md:text-6xl font-bold text-ink mt-4 mb-5 leading-tight"
            >
              {service.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65 }}
              className="text-lg md:text-xl text-ink-mute"
            >
              {service.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/contact" className="btn-primary">
                Get a quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              {relatedProjects.length > 0 && (
                <a href="#proof" className="btn-secondary">
                  See related work
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-bold text-ink mb-6">What we offer</h2>
            <ul className="space-y-4">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <span className="text-ink-soft text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-ink mb-6">Stack we use</h2>
            <div className="flex flex-wrap gap-2 mb-10">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm border border-ink/10 bg-mist text-ink-soft"
                >
                  {tech}
                </span>
              ))}
            </div>
            <h2 className="font-display text-3xl font-bold text-ink mb-6">Outcomes</h2>
            <ul className="space-y-3">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="border-l-2 border-teal pl-4 text-ink-mute">
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section id="proof" className="section-padding bg-mist">
          <div className="container-custom">
            <div className="mb-10 max-w-2xl">
              <span className="section-label">Related work</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mt-4">
                Live proof for this service
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProjects.map((project, index) => {
                const domain = getDisplayDomain(project.link)
                return (
                  <motion.a
                    key={project.id}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06, duration: 0.55 }}
                    className="group border border-ink/10 bg-white overflow-hidden card-hover-lift"
                  >
                    <div className="relative h-44 bg-mist overflow-hidden">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} preview`}
                          fill
                          className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                            project.category === 'Mobile App' ? 'object-center' : 'object-top'
                          }`}
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(145deg, ${project.accent}, #F3F1EC)`,
                          }}
                        />
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs uppercase tracking-wider text-teal font-medium">
                          {project.category}
                          {domain ? ` · ${domain}` : ''}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-ink/25 group-hover:text-teal" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-ink mb-1">{project.title}</h3>
                      <p className="text-sm text-teal font-medium mb-3">{project.result}</p>
                      <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
                        <ExternalLink className="w-3.5 h-3.5" />
                        {getProjectCta(project.link)}
                      </span>
                    </div>
                  </motion.a>
                )
              })}
            </div>
            <div className="mt-8">
              <Link href="/portfolio" className="text-teal font-semibold inline-flex items-center gap-2">
                View all work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="pb-24 md:pb-32">
        <div className="container-custom">
          <div className="bg-ink text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Ready to start {service.title.toLowerCase()}?
              </h2>
              <p className="text-white/60 max-w-xl">
                Share your requirement — we reply with scope options and a clear next step.
              </p>
            </div>
            <Link href="/contact" className="btn-on-dark shrink-0">
              Get a free quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
