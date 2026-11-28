'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Quote, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'CEO, TrendCart India',
    rating: 5,
    text: 'SHIFA DIGITAL SOLUTION transformed our online presence completely. Their team delivered a stunning e-commerce platform that increased our conversions by 300%. Professional, innovative, and truly results-driven.',
    initials: 'RS',
    gradient: 'from-neon-blue to-cyan-500',
  },
  {
    name: 'Priya Nair',
    role: 'Founder, HealthFirst Clinics',
    rating: 5,
    text: 'The mobile app they developed for our clinic network exceeded all expectations. Clean code, beautiful design, and the patient management system reduced our no-shows by 40%. Highly recommend!',
    initials: 'PN',
    gradient: 'from-neon-purple to-pink-500',
  },
  {
    name: 'Amit Verma',
    role: 'Director, Digital Ventures',
    rating: 5,
    text: 'Working with SHIFA DIGITAL has been a game-changer for our business. Their UI/UX designs are not just beautiful but also highly functional. Our user engagement has skyrocketed since the redesign.',
    initials: 'AV',
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'Sneha Patel',
    role: 'CTO, FinEdge Solutions',
    rating: 5,
    text: 'Outstanding custom software development. They understood our complex fintech requirements and delivered a secure, scalable trading platform with 99.9% uptime. Truly professional team.',
    initials: 'SP',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    name: 'Vikram Reddy',
    role: 'Founder, PropVista Realty',
    rating: 5,
    text: 'The real estate platform they built for us has completely transformed how we sell properties. Virtual tours, AI matching, and the agent CRM — everything works seamlessly. Property inquiries went up 5x!',
    initials: 'VR',
    gradient: 'from-orange-400 to-red-500',
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="section-padding bg-dark-surface relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4">Client Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Don't just take our word for it — hear from businesses we've helped transform
          </p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          className="pb-16"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass-strong rounded-2xl p-8 h-full border border-white/5 hover:border-neon-blue/15 transition-colors duration-500"
              >
                <Quote className="w-10 h-10 text-neon-blue mb-4 opacity-30" />
                <div className="flex mb-4 gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/70 mb-6 text-sm leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center space-x-4">
                  <div className={`w-11 h-11 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white font-semibold text-sm">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-white/40 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
