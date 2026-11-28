'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Calendar, Clock, Loader2, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { contactServiceOptions } from '@/lib/contactOptions'

const appointmentSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().optional(),
})

type AppointmentFormData = z.infer<typeof appointmentSchema>

const timeSlots = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
]

const fieldClass =
  'w-full px-4 py-3 bg-mist border border-ink/10 rounded-md text-ink placeholder:text-ink-mute/70 focus:outline-none focus:ring-2 focus:ring-teal/40'

export default function AppointmentBooking() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  })

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          service: `Appointment: ${data.service}`,
          message: `Appointment Request:\nDate: ${data.date}\nTime: ${data.time}\nService: ${data.service}\n\n${data.message || 'No additional message'}`,
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        toast.success('Appointment request submitted successfully!')
        setTimeout(() => {
          reset()
          setIsSubmitted(false)
        }, 3000)
      } else {
        throw new Error('Failed to submit appointment')
      }
    } catch {
      toast.error('Failed to submit appointment. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white border border-ink/10 rounded-md p-10 text-center"
      >
        <div className="w-16 h-16 bg-teal/15 text-teal rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl font-bold mb-3 text-ink">Appointment requested</h3>
        <p className="text-ink-mute">
          We received your request and will confirm by phone or email shortly.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="bg-white border border-ink/10 rounded-md p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 bg-teal/10 text-teal rounded-md flex items-center justify-center">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
            Book a free appointment
          </h2>
          <p className="text-ink-mute text-sm">Mon–Fri, 9:00 AM – 6:00 PM IST</p>
        </div>
      </div>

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

        <div>
          <label className="block text-ink-soft mb-2 text-sm font-medium">Phone *</label>
          <input
            {...register('phone')}
            type="tel"
            className={fieldClass}
            placeholder="+91 9234578836"
          />
          {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-ink-soft mb-2 text-sm font-medium">Preferred date *</label>
            <input
              {...register('date')}
              type="date"
              min={new Date().toISOString().split('T')[0]}
              className={fieldClass}
            />
            {errors.date && <p className="text-red-600 text-sm mt-1">{errors.date.message}</p>}
          </div>
          <div>
            <label className="block text-ink-soft mb-2 text-sm font-medium">Preferred time *</label>
            <select {...register('time')} className={fieldClass}>
              <option value="">Select time</option>
              {timeSlots.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {errors.time && <p className="text-red-600 text-sm mt-1">{errors.time.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-ink-soft mb-2 text-sm font-medium">Service *</label>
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
          <label className="block text-ink-soft mb-2 text-sm font-medium">Additional message</label>
          <textarea
            {...register('message')}
            rows={4}
            className={`${fieldClass} resize-none`}
            placeholder="Tell us briefly what you need..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Clock className="w-5 h-5" />
              Book appointment
            </>
          )}
        </button>
      </form>
    </motion.div>
  )
}
