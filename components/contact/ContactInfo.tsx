'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { WHATSAPP_INTRO } from '@/lib/contactOptions'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email us',
    info: 'info@shifadigitalsolution.in',
    link: 'mailto:info@shifadigitalsolution.in',
  },
  {
    icon: Phone,
    title: 'Call us',
    info: '+91 9234578836',
    link: 'tel:+919234578836',
  },
  {
    icon: MapPin,
    title: 'Visit us',
    info: '6th Cross, RMV 2nd Stage, Puttaiah Compound, Bangalore 560094',
    link: 'https://maps.google.com/?q=6th+Cross+RMV+2nd+Stage+Puttaiah+Compound+Bangalore+560094',
  },
  {
    icon: Clock,
    title: 'Business hours',
    info: 'Mon – Fri: 9:00 AM – 6:00 PM IST',
    link: null,
  },
]

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-ink">
          Contact information
        </h2>
        <p className="text-ink-mute mb-2">
          Reach us by email, phone, WhatsApp, or visit our Bangalore office.
        </p>
      </div>

      <div className="space-y-3">
        {contactMethods.map((method, index) => {
          const Icon = method.icon
          const inner = (
            <>
              <div className="w-11 h-11 bg-teal/10 text-teal rounded-md flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-ink font-semibold mb-1">{method.title}</h3>
                <p className="text-ink-mute text-sm">{method.info}</p>
              </div>
            </>
          )

          return method.link ? (
            <motion.a
              key={method.title}
              href={method.link}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="bg-white border border-ink/10 p-5 flex items-start gap-4 hover:border-teal transition-colors"
            >
              {inner}
            </motion.a>
          ) : (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="bg-white border border-ink/10 p-5 flex items-start gap-4"
            >
              {inner}
            </motion.div>
          )
        })}
      </div>

      <div className="bg-white border border-ink/10 p-5">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-11 h-11 bg-[#25D366]/15 text-[#128C7E] rounded-md flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-ink font-semibold">WhatsApp</h3>
            <p className="text-ink-mute text-sm">Fastest way to share your requirement</p>
          </div>
        </div>
        <a
          href={`https://wa.me/919234578836?text=${encodeURIComponent(WHATSAPP_INTRO)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full text-center"
        >
          Start WhatsApp chat
        </a>
      </div>
    </motion.div>
  )
}
