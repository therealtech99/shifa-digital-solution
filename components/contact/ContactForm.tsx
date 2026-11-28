'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Send, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { contactServiceOptions } from '@/lib/contactOptions'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const fieldClass =
  'w-full px-4 py-3 bg-mist border border-ink/10 rounded-md text-ink placeholder:text-ink-mute/70 focus:outline-none focus:ring-2 focus:ring-teal/40'

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast.success('Message sent successfully! We will get back to you soon.')
        reset()
      } else {
        throw new Error('Failed to send message')
      }
    } catch {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="bg-white border border-ink/10 rounded-md p-6 md:p-8"
    >
      <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-ink">
        Send us a message
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-ink-soft mb-2 text-sm font-medium">Name *</label>
            <input {...register('name')} type="text" className={fieldClass} placeholder="Your name" />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-ink-soft mb-2 text-sm font-medium">Email *</label>
            <input
              {...register('email')}
              type="email"
              className={fieldClass}
              placeholder="you@company.com"
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-ink-soft mb-2 text-sm font-medium">Phone</label>
            <input
              {...register('phone')}
              type="tel"
              className={fieldClass}
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label className="block text-ink-soft mb-2 text-sm font-medium">Company</label>
            <input
              {...register('company')}
              type="text"
              className={fieldClass}
              placeholder="Your company"
            />
          </div>
        </div>

        <div>
          <label className="block text-ink-soft mb-2 text-sm font-medium">
            Service interested in *
          </label>
          <select {...register('service')} className={fieldClass}>
            <option value="">Select a service</option>
            {contactServiceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.service && <p className="text-red-600 text-sm mt-1">{errors.service.message}</p>}
        </div>

        <div>
          <label className="block text-ink-soft mb-2 text-sm font-medium">Message *</label>
          <textarea
            {...register('message')}
            rows={6}
            className={`${fieldClass} resize-none`}
            placeholder="Tell us about your project..."
          />
          {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Send message
            </>
          )}
        </button>
      </form>
    </motion.div>
  )
}
