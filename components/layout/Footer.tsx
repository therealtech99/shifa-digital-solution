'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'Website Development', href: '/services/website-development' },
    { name: 'Mobile App Development', href: '/services/mobile-app-development' },
    { name: 'Custom Software', href: '/services/custom-software' },
    { name: 'E-commerce Solutions', href: '/services/ecommerce' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Work', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-white border-t border-ink/10">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/logo.png"
                alt="SHIFA DIGITAL SOLUTION"
                width={180}
                height={54}
                className="object-contain h-12 w-auto"
              />
            </Link>
            <p className="text-ink-mute text-sm leading-relaxed mb-4">
              Software that runs your business — websites, apps, and custom systems for Indian SMEs.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-2 border border-ink/10 rounded-md">
              <span className="text-[10px] font-bold tracking-wide bg-teal text-white px-1.5 py-0.5 rounded">
                MSME
              </span>
              <span className="text-xs text-ink-mute font-mono">UDYAM-JH-08-0045200</span>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-ink mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-ink-mute hover:text-teal text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-ink mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-ink-mute hover:text-teal text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-ink mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-teal mt-0.5 shrink-0" />
                <span className="text-ink-mute">
                  6th Cross, RMV 2nd Stage, Puttaiah Compound,
                  <br />
                  Bangalore, Karnataka 560094
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-teal shrink-0" />
                <a href="tel:+919234578836" className="text-ink-mute hover:text-teal">
                  +91 9234578836
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal shrink-0" />
                <a
                  href="mailto:info@shifadigitalsolution.in"
                  className="text-ink-mute hover:text-teal"
                >
                  info@shifadigitalsolution.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ink/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ink-mute text-sm">
            © {currentYear} SHIFA DIGITAL SOLUTION. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-ink-mute hover:text-teal text-sm transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
