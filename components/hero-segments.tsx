'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n-context'
import { Link } from '@/lib/i18n-routing'
import Image from 'next/image'

export default function HeroSegments() {
  const { t } = useTranslation()
  const [isMobile, setIsMobile] = useState(true) // Default to mobile for SSR
  const [videoLoaded, setVideoLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  const bullets = [
    t('hero.bullet1'),
    t('hero.bullet2'),
    t('hero.bullet3')
  ]

  // Detect device type on client
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Lazy load video only on desktop after initial render
  useEffect(() => {
    if (!isMobile && videoRef.current && !videoLoaded) {
      // Small delay to ensure LCP image renders first
      const timer = setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.src = '/hero-video/sakhalin.mp4'
          videoRef.current.load()
          setVideoLoaded(true)
        }
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isMobile, videoLoaded])

  return (
    <section className="relative min-h-[75vh] max-h-[85vh] md:min-h-[70vh] overflow-hidden flex items-center">
      {/* Background - Image for mobile, Video for desktop */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          {/* Mobile: Static optimized image (LCP element) */}
          <Image
            src="/hero-fullscreen/epic-hero.webp"
            alt="Sakhalin landscape"
            fill
            priority
            quality={85}
            sizes="100vw"
            className={`object-cover ${!isMobile && videoLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
          />
          
          {/* Desktop: Video (lazy loaded) */}
          {!isMobile && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              className={`absolute inset-0 w-full h-full object-cover ${videoLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
              poster="/hero-fullscreen/epic-hero.webp"
            />
          )}
          
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-10 md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 md:space-y-10"
        >
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 md:space-y-6 text-center"
          >
            <h1 className="hero-h1-premium text-white px-4 text-shadow-hero">
              {t('hero.title')} <span className="text-[#B89968]">{t('hero.titleAccent')}</span>
            </h1>
            <p className="type-body-lg text-white/90 max-w-3xl mx-auto px-4 font-light text-shadow-subtitle">
              {t('hero.subtitle')}
            </p>
          </motion.div>

          {/* Bullets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="flex flex-wrap justify-center gap-3">
              {bullets.map((bullet, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm"
                >
                  ✓ {bullet}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="#lead"
              className="w-full sm:w-auto px-8 py-4 rounded-sm text-base font-medium tracking-wide text-[#30495E] text-center bg-white hover:bg-[#FDFBF9] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              {t('hero.ctaPrimary')}
            </Link>
            <Link
              href="#tours"
              className="w-full sm:w-auto px-8 py-4 rounded-sm text-base font-medium tracking-wide text-white text-center border border-white/50 hover:bg-white/10 transition-all duration-300"
            >
              {t('hero.ctaSecondary')}
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center gap-4 mt-12 pt-10 border-t border-white/20"
          >
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-white">{t('trust.tourists')}</div>
                <div className="text-xs md:text-sm text-white/70">{t('trust.touristsLabel')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-white">{t('trust.yearsShort')}</div>
                <div className="text-xs md:text-sm text-white/70">{t('hero.experience')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-white">{t('trust.rating')}</div>
                <div className="text-xs md:text-sm text-white/70">{t('hero.onYandex')}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
