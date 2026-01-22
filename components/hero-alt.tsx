'use client'

import { motion } from 'framer-motion'
import { Star, Shield, Clock, BadgeCheck, TrendingUp, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function HeroAlt() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full min-h-[600px] md:min-h-[700px]">
          {/* Video element */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="/hero-fullscreen/epic-hero.webp"
          >
            <source src="/hero-video/sakhalin.mp4" type="video/mp4" />
          </video>
          {/* Gradient overlays for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-6 md:py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-5 md:space-y-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold uppercase tracking-wide">
              Официальный туроператор РТО 022173
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight px-4">
              Сахалин и Курилы —{' '}
              <span className="text-amber-300">
                комфортные туры
              </span>
              {' '}по островам, где все продумано за вас
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto px-4 font-light">
              Вам остаётся только наслаждаться. Мы берём на себя логистику, размещение и все «что если».
            </p>
          </motion.div>

          {/* Trust badges - redesigned as glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 px-4"
          >
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all">
              <Shield className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="text-white text-xs sm:text-sm font-medium">План Б на случай непогоды</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all">
              <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="text-white text-xs sm:text-sm font-medium">Координатор 24/7</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-all">
              <BadgeCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="text-white text-xs sm:text-sm font-medium">Без скрытых доплат</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center justify-center gap-2 px-4"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
              <Link
                href="#lead"
                className="group inline-flex items-center justify-center whitespace-nowrap h-14 px-6 sm:px-8 rounded-sm bg-ocean text-white font-semibold shadow-lg shadow-primary/30 hover:bg-ocean-hover hover:shadow-primary/50 hover:-translate-y-0.5 transition-all text-base sm:text-lg"
              >
                Получить программу
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#styles"
                className="inline-flex items-center justify-center whitespace-nowrap h-14 px-6 sm:px-8 rounded-sm bg-white/10 backdrop-blur-md border-2 border-white/40 text-white hover:bg-white/20 hover:border-white transition-all font-semibold text-base sm:text-lg"
              >
                Выбрать формат отдыха
              </Link>
            </div>
            <span className="text-xs text-white/70 mt-1">Ответим в мессенджере за 30 минут (в рабочее время)</span>
          </motion.div>

          {/* Stats & Ratings - redesigned as unified glass card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-4 px-5 sm:px-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 mx-4"
          >
            {/* Stats */}
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <div className="text-left">
                <div className="text-2xl font-bold text-white leading-none">15+</div>
                <div className="text-[10px] text-white/70 leading-tight">лет на рынке</div>
              </div>
            </div>
            
            <div className="hidden sm:block w-px h-10 bg-white/20" />
            
            <div className="text-left">
              <div className="text-2xl font-bold text-white leading-none">12000+</div>
              <div className="text-[10px] text-white/70 leading-tight">довольных туристов</div>
            </div>
            
            <div className="hidden sm:block w-px h-10 bg-white/20" />
            
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 flex-shrink-0" />
              <div className="text-left">
                <div className="text-2xl font-bold text-white leading-none">95%</div>
                <div className="text-[10px] text-white/70 leading-tight">готовы вернуться</div>
              </div>
            </div>
            
            <div className="hidden md:block w-px h-10 bg-white/20" />
            
            {/* Ratings */}
            <a 
              href="https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
            >
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 flex-shrink-0" />
              <div className="text-left">
                <div className="text-lg font-bold text-white leading-none">5.0</div>
                <div className="text-[10px] text-white/70 leading-tight">рейтинг Яндекс</div>
              </div>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
