'use client'

import { motion } from 'framer-motion'
import { BadgeCheck, Star, TrendingUp, Users, Shield } from 'lucide-react'

export default function TrustStrip() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-white/95 backdrop-blur-sm border-y border-stone-200 py-3 sm:py-4"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop: Grid Layout */}
        <div className="hidden md:grid grid-cols-5 gap-4 lg:gap-6 items-center justify-items-center">
          {/* Яндекс */}
          <a
            href="https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-stone-800 hover:text-ocean transition-colors"
          >
            <Star className="w-6 h-6 fill-amber-400 text-amber-400 flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm">Рейтинг 5.0</span>
              <span className="font-medium text-xs text-stone-600">Яндекс Карты</span>
            </div>
          </a>

          {/* 15+ лет */}
          <div className="flex items-center gap-2.5 text-stone-800">
            <TrendingUp className="w-6 h-6 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm">15+ лет</span>
              <span className="font-medium text-xs text-stone-600">на рынке</span>
            </div>
          </div>

          {/* Туристов */}
          <div className="flex items-center gap-2.5 text-stone-800">
            <Users className="w-6 h-6 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm">12 000+</span>
              <span className="font-medium text-xs text-stone-600">туристов</span>
            </div>
          </div>

          {/* РТО */}
          <div className="flex items-center gap-2.5 text-stone-800">
            <BadgeCheck className="w-6 h-6 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm">РТО 022173</span>
              <span className="font-medium text-xs text-stone-600">реестр туроператоров</span>
            </div>
          </div>

          {/* Сделки застрахованы */}
          <div className="flex items-center gap-2.5 text-stone-800">
            <Shield className="w-6 h-6 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-sm">Застраховано</span>
              <span className="font-medium text-xs text-stone-600">все сделки</span>
            </div>
          </div>
        </div>

        {/* Mobile: 2 rows x 3 cols, last row centered */}
        <div className="grid grid-cols-3 md:hidden gap-3 text-xs">
          {/* Яндекс */}
          <a
            href="https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-stone-800 hover:text-ocean transition-colors"
          >
            <Star className="w-5 h-5 fill-amber-400 text-amber-400 flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xs">5.0</span>
              <span className="font-medium text-[10px] text-stone-600">Яндекс</span>
            </div>
          </a>

          {/* 15+ лет */}
          <div className="flex items-center gap-2 text-stone-800">
            <TrendingUp className="w-5 h-5 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xs">15+ лет</span>
              <span className="font-medium text-[10px] text-stone-600">на рынке</span>
            </div>
          </div>

          {/* Туристов */}
          <div className="flex items-center gap-2 text-stone-800">
            <Users className="w-5 h-5 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xs">12 000+</span>
              <span className="font-medium text-[10px] text-stone-600">туристов</span>
            </div>
          </div>

          {/* РТО */}
          <div className="flex items-center gap-2 text-stone-800 col-start-1">
            <BadgeCheck className="w-5 h-5 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xs">РТО</span>
              <span className="font-medium text-[10px] text-stone-600">022173</span>
            </div>
          </div>

          {/* Страховка */}
          <div className="flex items-center gap-2 text-stone-800 col-start-2">
            <Shield className="w-5 h-5 text-ocean flex-shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-xs">Застраховано</span>
              <span className="font-medium text-[10px] text-stone-600">все сделки</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
