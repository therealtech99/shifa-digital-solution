'use client'

import { getDisplayDomain, projects } from '@/lib/projects'

export default function Marquee() {
  const items = projects.map((p) => ({
    name: p.title,
    domain: getDisplayDomain(p.link),
  }))
  const loop = [...items, ...items]

  return (
    <section className="relative border-y border-ink/10 bg-white py-5 overflow-hidden">
      <div className="marquee-track gap-10 px-4">
        {loop.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="flex items-center gap-3 shrink-0 text-ink/80"
          >
            <span className="font-display text-lg md:text-xl font-semibold tracking-tight">
              {item.name}
            </span>
            {item.domain && (
              <span className="text-xs text-ink-mute border border-ink/10 px-2 py-0.5 rounded-sm">
                {item.domain}
              </span>
            )}
            <span className="w-1.5 h-1.5 rounded-full bg-teal/70" />
          </div>
        ))}
      </div>
    </section>
  )
}
