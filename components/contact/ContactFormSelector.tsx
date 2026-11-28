'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import ContactForm from './ContactForm'
import AppointmentBooking from './AppointmentBooking'

export default function ContactFormSelector() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const isAppointment = searchParams.get('type') === 'appointment'

  const setMode = (appointment: boolean) => {
    const params = new URLSearchParams(searchParams.toString())
    if (appointment) params.set('type', 'appointment')
    else params.delete('type')
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  return (
    <div>
      <div className="flex gap-2 mb-5 p-1 bg-white border border-ink/10 rounded-md w-fit">
        <button
          type="button"
          onClick={() => setMode(false)}
          className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
            !isAppointment ? 'bg-teal text-white' : 'text-ink-soft hover:text-teal'
          }`}
        >
          Send a message
        </button>
        <button
          type="button"
          onClick={() => setMode(true)}
          className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
            isAppointment ? 'bg-teal text-white' : 'text-ink-soft hover:text-teal'
          }`}
        >
          Book appointment
        </button>
      </div>
      {isAppointment ? <AppointmentBooking /> : <ContactForm />}
    </div>
  )
}
