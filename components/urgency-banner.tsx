'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Flame, Star, Building2, Zap } from 'lucide-react'

type AudienceType = 'adventure' | 'premium' | 'corporate' | 'default'

const BANNER_CONFIG: Record<AudienceType, {
  icon: typeof Flame
  iconColor: string
  gradient: string
  text: string
  highlight: string
  deadline: string
}> = {
  adventure: {
    icon: Flame,
    iconColor: 'text-orange-200',
    gradient: 'from-orange-500 to-amber-500',
    text: 'Вулканы Курил ждут вас!',
    highlight: 'Последние 3 места на июль 2026',
    deadline: '2026-07-01T00:00:00'
  },
  premium: {
    icon: Star,
    iconColor: 'text-yellow-200',
    gradient: 'from-amber-600 to-yellow-500',
    text: 'VIP-тур со скидкой 15%',
    highlight: 'Эксклюзивное предложение',
    deadline: '2026-01-31T23:59:59'
  },
  corporate: {
    icon: Building2,
    iconColor: 'text-blue-200',
    gradient: 'from-blue-800 to-blue-500',
    text: '-20% на группы от 10 человек',
    highlight: 'Раннее бронирование для компаний',
    deadline: '2026-02-15T23:59:59'
  },
  default: {
    icon: Zap,
    iconColor: 'text-teal-200',
    gradient: 'from-teal-500 to-cyan-500',
    text: 'Осталось 5 мест',
    highlight: 'Раннее бронирование -15%',
    deadline: '2026-01-31T23:59:59'
  }
}

export default function UrgencyBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [audience, setAudience] = useState<AudienceType>('default')
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Проверяем localStorage на закрытие баннера
    const closed = sessionStorage.getItem('urgencyBannerClosed')
    if (closed === 'true') {
      setIsVisible(false)
      return
    }

    // Определяем аудиторию из URL или localStorage
    const urlParams = new URLSearchParams(window.location.search)
    const urlAudience = urlParams.get('audience') as AudienceType
    const savedAudience = localStorage.getItem('audience') as AudienceType
    
    if (urlAudience && BANNER_CONFIG[urlAudience]) {
      setAudience(urlAudience)
    } else if (savedAudience && BANNER_CONFIG[savedAudience]) {
      setAudience(savedAudience)
    }
  }, [])

  useEffect(() => {
    if (!mounted || !isVisible) return

    const config = BANNER_CONFIG[audience]
    const deadline = new Date(config.deadline).getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const distance = deadline - now

      if (distance < 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0 })
        return
      }

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      })
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 60000)

    return () => clearInterval(interval)
  }, [audience, isVisible, mounted])

  const handleClose = () => {
    setIsVisible(false)
    sessionStorage.setItem('urgencyBannerClosed', 'true')
  }

  if (!mounted || !isVisible) return null

  const config = BANNER_CONFIG[audience]
  const Icon = config.icon

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`sticky top-0 z-[999] bg-gradient-to-r ${config.gradient} text-white shadow-lg`}
      >
        <div className="max-w-container mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-3 flex-wrap relative pr-10 md:pr-0">
            {/* Иконка */}
            <Icon className={`w-5 h-5 ${config.iconColor} flex-shrink-0 animate-pulse`} />
            
            {/* Текст */}
            <div className="flex items-center gap-2 flex-wrap justify-center text-center">
              <span className="font-bold">{config.highlight}</span>
              <span className="hidden sm:inline">|</span>
              <span className="text-white/90">{config.text}</span>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-1 text-sm border-l border-white/30 pl-3 ml-2">
              <span className="hidden sm:inline text-white/80">До конца:</span>
              <span className="font-mono font-semibold">
                {countdown.days}д {countdown.hours}ч {countdown.minutes}м
              </span>
            </div>

            {/* Кнопка закрытия */}
            <button
              onClick={handleClose}
              className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              aria-label="Закрыть баннер"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
