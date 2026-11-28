'use client'

import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { projects } from '@/lib/projects'

const WHATSAPP =
  'https://wa.me/919234578836?text=' +
  encodeURIComponent(
    'Hi Shifa Digital Solution — I want a quote for a website / app / custom software. Can we talk?'
  )

const heroSlides = projects.filter((p) => p.image).slice(0, 5)

export default function Hero() {
  const [active, setActive] = useState(0)
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18 })
  const springY = useSpring(y, { stiffness: 220, damping: 18 })

  useEffect(() => {
    if (heroSlides.length < 2) return
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length)
    }, 4200)
    return () => clearInterval(id)
  }, [])

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = buttonRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(Math.max(-8, Math.min(8, dx * 0.18)))
    y.set(Math.max(-8, Math.min(8, dy * 0.18)))
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-white">
      {/* Full-bleed rotating project heroes */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          {heroSlides[active]?.image && (
            <motion.div
              key={heroSlides[active].id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={heroSlides[active].image!}
                alt=""
                fill
                priority
                className="object-cover object-top animate-ken-burns"
                sizes="100vw"
              />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        <div className="noise-overlay opacity-[0.12] mix-blend-soft-light" />
      </div>

      <div className="container-custom relative z-10 min-h-[100svh] flex flex-col justify-end md:justify-center pb-16 pt-28 md:py-32">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-sm md:text-base tracking-[0.28em] uppercase text-teal-soft mb-6"
          >
            Shifa Digital Solution
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="font-display text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.4rem] font-bold leading-[0.98] tracking-tight mb-6"
          >
            Software that
            <br />
            <span className="text-white/55">runs your business.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.75 }}
            className="text-lg md:text-xl text-white/65 max-w-xl mb-10 leading-relaxed"
          >
            Websites, Android apps, and custom software for Indian SMEs who need clarity,
            speed, and systems that actually work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.75 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-12"
          >
            <motion.a
              ref={buttonRef}
              href="/contact"
              style={{ x: springX, y: springY }}
              onMouseMove={onMove}
              onMouseLeave={() => {
                x.set(0)
                y.set(0)
              }}
              className="btn-on-dark"
            >
              Get a quote
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <Link
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/25 text-white font-semibold rounded-sm hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {heroSlides.slice(0, 4).map((slide, i) => (
                <button
                  key={slide.id}
                  onClick={() => setActive(i)}
                  className={`relative w-12 h-8 md:w-14 md:h-9 overflow-hidden border transition-all ${
                    active === i ? 'border-white scale-110 z-10' : 'border-white/30 opacity-70'
                  }`}
                  aria-label={`Show ${slide.title}`}
                >
                  {slide.image && (
                    <Image src={slide.image} alt="" fill className="object-cover object-top" />
                  )}
                </button>
              ))}
            </div>
            <div className="text-sm text-white/50">
              <span className="text-white font-medium">
                {String(active + 1).padStart(2, '0')}
              </span>
              <span className="mx-1">/</span>
              <span>{String(heroSlides.length).padStart(2, '0')}</span>
              <span className="ml-3 hidden sm:inline">{heroSlides[active]?.title}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
