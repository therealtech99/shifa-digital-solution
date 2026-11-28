'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'

const navLinks = [
  { name: 'Work', href: '/portfolio' },
  { name: 'About', href: '/about' },
  {
    name: 'Services',
    href: '/services',
    submenu: [
      { name: 'Website Development', href: '/services/website-development' },
      { name: 'Mobile App Development', href: '/services/mobile-app-development' },
      { name: 'Custom Software', href: '/services/custom-software' },
      { name: 'E-commerce Solutions', href: '/services/ecommerce' },
      { name: 'UI/UX Design', href: '/services/ui-ux-design' },
      { name: 'Maintenance & Support', href: '/services/maintenance' },
    ],
  },
  { name: 'Contact', href: '/contact' },
]

const DARK_HERO_ROUTES = new Set(['/', '/portfolio'])

export default function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const darkHero = mounted && DARK_HERO_ROUTES.has(pathname || '/')
  const useLightNav = !darkHero || isScrolled

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setActiveSubmenu(null)
  }, [pathname])

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useLightNav
          ? 'bg-mist/95 border-b border-ink/10 backdrop-blur-md'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <div className="relative h-10 md:h-12 w-auto min-w-[120px]">
              <Image
                src="/logo.png"
                alt="SHIFA DIGITAL SOLUTION"
                width={200}
                height={60}
                className="object-contain h-full w-auto"
                priority
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 transition-colors font-medium ${
                    useLightNav
                      ? 'text-ink-soft hover:text-teal'
                      : 'text-white/80 hover:text-white'
                  }`}
                  onMouseEnter={() => link.submenu && setActiveSubmenu(link.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <span>{link.name}</span>
                  {link.submenu && <ChevronDown className="w-4 h-4" />}
                </Link>

                {link.submenu && (
                  <AnimatePresence>
                    {activeSubmenu === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-white border border-ink/10 rounded-md p-2 shadow-sm"
                        onMouseEnter={() => setActiveSubmenu(link.name)}
                        onMouseLeave={() => setActiveSubmenu(null)}
                      >
                        {link.submenu.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="block px-3 py-2 text-sm text-ink-soft hover:text-teal hover:bg-mist rounded-md transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className={`!py-2.5 !px-5 text-sm inline-flex items-center justify-center font-semibold rounded-sm transition-colors ${
                useLightNav
                  ? 'btn-primary'
                  : 'bg-white text-ink hover:bg-teal hover:text-white'
              }`}
            >
              Get a quote
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 ${useLightNav ? 'text-ink' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-ink/10"
          >
            <div className="container-custom py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    className="block px-3 py-2.5 text-ink-soft hover:text-teal"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.submenu?.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      className="block px-6 py-2 text-sm text-ink-mute hover:text-teal"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              ))}
              <Link
                href="/contact"
                className="block mt-3 btn-primary text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get a quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
