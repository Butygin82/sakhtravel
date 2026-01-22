'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Star, Shield, Clock, BadgeCheck, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const slides = [
  {
    src: '/hero-slides/slide1.jpg',
    alt: 'Остров Итуруп - Курильские острова',
    location: 'Остров Итуруп',
    caption: 'Дикая природа Курильских островов',
  },
  {
    src: '/hero-slides/slide2.jpg',
    alt: 'Мыс Великан на Сахалине',
    location: 'Мыс Великан',
    caption: 'Знаменитые скальные арки и гроты',
  },
  {
    src: '/hero-slides/slide3.png',
    alt: 'Вулкан Баранского на Итурупе',
    location: 'Вулкан Баранского',
    caption: 'Горячие источники среди вулканов',
  },
  {
    src: '/hero-slides/slide4.png',
    alt: 'Маяк Анива на Сахалине',
    location: 'Маяк Анива',
    caption: 'Легендарный маяк на краю света',
  },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index: number) => setCurrent(index)
  const goPrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length)

  return (
    <section className="relative py-12 md:py-16" style={{ background: 'var(--c-bg)' }}>
      <div className="max-w-container mx-auto px-4">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-accent/5 text-accent text-xs font-semibold uppercase tracking-wide">
                Официальный туроператор РТО 022173
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-navy leading-tight mb-4">
              Сахалин и Курилы — <span className="text-ocean">комфортные туры</span> по островам, где все продумано за вас
            </h1>
            <p className="text-graphite-secondary text-base md:text-lg mb-5 max-w-lg">
              Вам остаётся только наслаждаться. Мы берём на себя логистику, размещение и все «что если».
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap md:flex-nowrap gap-2 md:gap-3 mb-6">
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-stone-warm border border-stone-border text-xs md:text-sm">
                <Shield className="w-3.5 h-3.5 text-ocean flex-shrink-0" />
                <span className="text-graphite-secondary whitespace-nowrap">План Б на случай непогоды</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-stone-warm border border-stone-border text-xs md:text-sm">
                <Clock className="w-3.5 h-3.5 text-ocean flex-shrink-0" />
                <span className="text-graphite-secondary whitespace-nowrap">Координатор 24/7</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-stone-warm border border-stone-border text-xs md:text-sm">
                <BadgeCheck className="w-3.5 h-3.5 text-ocean flex-shrink-0" />
                <span className="text-graphite-secondary whitespace-nowrap">Без скрытых доплат</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-6 items-start">
              <div className="flex flex-col">
                <Link
                  href="#lead"
                  className="btn btn-primary min-w-[240px] h-14 px-8 rounded-full text-lg"
                >
                  Получить программу
                </Link>
                <span className="text-xs mt-1.5 text-center" style={{ color: 'var(--c-text-muted)' }}>Ответим в мессенджере за 30 минут (в рабочее время)</span>
              </div>
              <Link
                href="#styles"
                className="btn btn-secondary min-w-[240px] h-14 px-8 rounded-full text-lg"
              >
                Выбрать формат отдыха
              </Link>
            </div>

            {/* Unified Trust Bar: Stats + Ratings */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 py-4 px-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-accent/10 shadow-sm">
              {/* Stats */}
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-2xl font-bold text-accent leading-none">15+</div>
                  <div className="text-[10px] text-[var(--c-text-2)] leading-tight">лет на рынке</div>
                </div>
              </div>
              
              <div className="hidden sm:block w-px h-10 bg-accent/10" />
              
              <div>
                <div className="text-2xl font-bold text-accent leading-none">12000+</div>
                <div className="text-[10px] text-[var(--c-text-2)] leading-tight">довольных туристов</div>
              </div>
              
              <div className="hidden sm:block w-px h-10 bg-accent/10" />
              
              <div>
                <div className="text-2xl font-bold text-accent flex items-center gap-1 leading-none">
                  95% <Star className="w-4 h-4 fill-primary text-primary" />
                </div>
                <div className="text-[10px] text-[var(--c-text-2)] leading-tight">готовы вернуться</div>
              </div>
              
              <div className="hidden md:block w-px h-10 bg-accent/10" />
              
              {/* Ratings */}
              <a 
                href="https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              >
                <Star className="w-4 h-4 fill-[#FFCC00] text-[#FFCC00]" />
                <div>
                  <div className="text-lg font-bold text-accent leading-none">5.0</div>
                  <div className="text-[10px] text-[var(--c-text-2)] leading-tight">рейтинг Яндекс</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Hero Slider */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative order-first lg:order-last"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <div className="aspect-[4/3] relative bg-muted">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={slides[current]?.src ?? ''}
                      alt={slides[current]?.alt ?? ''}
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Caption */}
                <div className="absolute left-4 right-4 bottom-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-2 text-white/90 text-sm mb-1">
                        <MapPin className="w-4 h-4" />
                        {slides[current]?.location}
                      </div>
                      <p className="text-white font-medium">{slides[current]?.caption}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation arrows */}
                <button
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={goNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {slides?.map?.((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? 'w-6 bg-primary' : 'bg-accent/20 hover:bg-accent/40'
                  }`}
                />
              ))}
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  )
}
