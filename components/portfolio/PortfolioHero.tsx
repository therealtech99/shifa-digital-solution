'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const EASE = [0.23, 1, 0.32, 1] as const

const screens = [
  {
    src: '/portfolio/villagemart/home.jpg',
    alt: 'VillageMart product catalog',
    depth: 0.45,
    delay: 0.18,
    duration: '7.4s',
    className: 'left-[2%] bottom-[8%] w-[34%] z-10',
  },
  {
    src: '/portfolio/villagemart/cart.jpg',
    alt: 'VillageMart cart and delivery',
    depth: 1,
    delay: 0.05,
    duration: '8.6s',
    className: 'left-[31%] bottom-0 w-[38%] z-30',
  },
  {
    src: '/portfolio/villagemart/pay.jpg',
    alt: 'VillageMart UPI and cash on delivery',
    depth: 0.62,
    delay: 0.28,
    duration: '6.8s',
    className: 'right-[2%] bottom-[10%] w-[34%] z-20',
  },
]

const lines = [
  { text: 'Real projects.', mute: false },
  { text: 'Live links.', mute: true },
]

function Phone({
  src,
  alt,
  depth,
  delay,
  duration,
  className,
  px,
  py,
  reduce,
}: {
  src: string
  alt: string
  depth: number
  delay: number
  duration: string
  className: string
  px: MotionValue<number>
  py: MotionValue<number>
  reduce: boolean
}) {
  const x = useTransform(px, (v) => v * 46 * depth)
  const y = useTransform(py, (v) => v * 28 * depth)
  const rotateY = useTransform(px, (v) => v * -10 * depth)
  const rotateX = useTransform(py, (v) => v * 8 * depth)

  return (
    <motion.div
      className={`absolute ${className}`}
      style={reduce ? undefined : { x, y, rotateX, rotateY, transformPerspective: 900 }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 72, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
      <div
        className={reduce ? undefined : 'float-soft'}
        style={reduce ? undefined : { animationDuration: duration, animationDelay: `${delay}s` }}
      >
        <div className="rounded-[1.7rem] bg-gradient-to-b from-white via-white to-white/80 p-[3px] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.7)]">
          <div className="relative aspect-[9/19.2] overflow-hidden rounded-[1.45rem] bg-black">
            <Image src={src} alt={alt} fill className="object-cover object-top" sizes="280px" priority />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/25" />
          </div>
        </div>
      </div>
      </motion.div>
    </motion.div>
  )
}

interface PortfolioHeroProps {
  /** Use on homepage — brand-first label, same work stage */
  variant?: 'home' | 'portfolio'
}

export default function PortfolioHero({ variant = 'portfolio' }: PortfolioHeroProps) {
  const isHome = variant === 'home'
  const stage = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(mx, { stiffness: 70, damping: 18, mass: 0.45 })
  const py = useSpring(my, { stiffness: 70, damping: 18, mass: 0.45 })
  const glowX = useTransform(px, (v) => 50 + v * 18)
  const glowY = useTransform(py, (v) => 42 + v * 14)
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgba(20,184,166,0.28), transparent 62%)`

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return
    const rect = stage.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <section
      ref={stage}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      className="relative min-h-[100svh] overflow-hidden bg-ink text-white"
    >
      <motion.div className="absolute inset-0" style={{ background: glow }} />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-teal/20 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-copper/15 blur-3xl" />
      <div className="noise-overlay opacity-[0.18] mix-blend-soft-light" />

      <div className="container-custom relative z-10 grid items-center gap-8 pb-16 pt-24 lg:min-h-[100svh] lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-x-6 lg:gap-y-8 lg:pb-20 lg:pt-32">
        <div className="max-w-xl lg:col-start-1 lg:row-start-1">
          {isHome ? (
            <>
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="section-label text-teal-soft"
              >
                Selected work
              </motion.span>
              <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[0.95] tracking-tight sm:text-5xl lg:text-[4.4rem]">
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-white"
                    initial={reduce ? false : { y: '112%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.95, delay: 0.08, ease: EASE }}
                  >
                    Shifa Digital
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-white"
                    initial={reduce ? false : { y: '112%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.95, delay: 0.16, ease: EASE }}
                  >
                    Solution
                  </motion.span>
                </span>
              </h1>
              <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-white/45 leading-tight">
                Real projects. Live links.
              </p>
            </>
          ) : (
            <>
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="section-label text-teal-soft"
              >
                Selected work
              </motion.span>
              <h1 className="mt-5 font-display text-[3.1rem] font-bold leading-[0.92] tracking-tight sm:text-6xl lg:text-[5.2rem]">
                {lines.map((line, i) => (
                  <span key={line.text} className="block overflow-hidden">
                    <motion.span
                      className={`block ${line.mute ? 'text-white/45' : 'text-white'}`}
                      initial={reduce ? false : { y: '112%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.95, delay: 0.08 + i * 0.1, ease: EASE }}
                    >
                      {line.text}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </>
          )}
        </div>

        <div className="relative h-[340px] sm:h-[460px] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:h-[680px]">
          <div className="absolute bottom-4 left-1/2 h-8 w-[68%] -translate-x-1/2 rounded-full bg-black/70 blur-2xl" />
          {screens.map((screen) => (
            <Phone key={screen.src} {...screen} px={px} py={py} reduce={reduce} />
          ))}
        </div>

        <div className="max-w-xl lg:col-start-1 lg:row-start-2">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
            className="mt-6 max-w-md text-lg leading-relaxed text-white/65"
          >
            A live Google Play grocery app, plus brand sites for factories, schools, and shops.
            Open any of them.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EASE }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="https://play.google.com/store/apps/details?id=com.villagemart.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-on-dark"
            >
              Open the app
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="#work"
              className="inline-flex items-center justify-center gap-2 border border-white/25 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              All projects
            </Link>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {[
              ['1,000+', 'App downloads'],
              ['5.0', 'From 21 reviews'],
              ['Play', 'Live listing'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl font-bold text-white sm:text-3xl">{value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-white/45">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
