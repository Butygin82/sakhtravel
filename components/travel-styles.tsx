'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Baby, Mountain, Fish, Crown, Briefcase, ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'
import type { Segment } from '@/lib/types'
import { scrollToElement } from '@/lib/utils'

// Приоритетные форматы для показа по умолчанию
const PRIORITY_SEGMENTS: Segment[] = ['comfort', 'vip', 'mice']

interface TravelStyle {
  slug: string
  segment: Segment
  title: string
  badge: string
  badgeColor: string
  description: string
  cta: string
  image: string
  icon: any
}

const styles: TravelStyle[] = [
  {
    slug: 'comfort',
    segment: 'comfort',
    title: 'Комфорт',
    badge: 'Комфорт',
    badgeColor: 'bg-blue-500',
    description: 'Красиво и спокойно: продуманная логистика, комфортные размещения',
    cta: 'Смотреть примеры маршрутов',
    image: '/travel-styles/comfort.webp',
    icon: Users,
  },
  {
    slug: 'family',
    segment: 'family',
    title: 'Семьи с детьми',
    badge: 'Семейный',
    badgeColor: 'bg-green-500',
    description: 'Комфортный темп, тёплые остановки, сценарии на погоду',
    cta: 'Семейные маршруты',
    image: '/travel-styles/family.webp',
    icon: Baby,
  },
  {
    slug: 'active',
    segment: 'active',
    title: 'Актив',
    badge: 'Активный',
    badgeColor: 'bg-ocean',
    description: 'Вулканы, тропы, океан — с безопасной организацией и понятной нагрузкой',
    cta: 'Посмотреть активные программы',
    image: '/travel-styles/active.webp',
    icon: Mountain,
  },
  {
    slug: 'fishing',
    segment: 'fishing',
    title: 'Рыбалка (премиум)',
    badge: 'Рыбалка',
    badgeColor: 'bg-cyan-500',
    description: 'Трофей + сервис + логистика под ключ',
    cta: 'Получить программу рыбалки',
    image: '/travel-styles/fishing.webp',
    icon: Fish,
  },
  {
    slug: 'premium',
    segment: 'vip',
    title: 'VIP / Приват',
    badge: 'VIP',
    badgeColor: 'bg-purple-500',
    description: 'Приватный формат, гибкость, внимание к деталям',
    cta: 'Запросить VIP-маршрут',
    image: '/travel-styles/premium.webp',
    icon: Crown,
  },
  {
    slug: 'corporate',
    segment: 'mice',
    title: 'MICE / Корпоратив',
    badge: 'MICE',
    badgeColor: 'bg-indigo-500',
    description: 'Инсентив и корпоративы на краю света без срывов',
    cta: 'Запросить КП / RFP',
    image: '/travel-styles/corporate.webp',
    icon: Briefcase,
  },
]

interface TravelStylesProps {
  activeSegment: Segment | null
  onSegmentChange: (segment: Segment | null) => void
}

export default function TravelStyles({ activeSegment, onSegmentChange }: TravelStylesProps) {
  const [showAll, setShowAll] = useState(false)
  
  const handleCardClick = (segment: Segment) => {
    onSegmentChange(segment)
    scrollToElement('#popular-tours', { delay: 200 })
  }

  // Сортируем: сначала приоритетные форматы
  const sortedStyles = [...styles].sort((a, b) => {
    const aIsPriority = PRIORITY_SEGMENTS.includes(a.segment)
    const bIsPriority = PRIORITY_SEGMENTS.includes(b.segment)
    if (aIsPriority && !bIsPriority) return -1
    if (!aIsPriority && bIsPriority) return 1
    return 0
  })

  // Показываем только приоритетные или все
  const visibleStyles = showAll 
    ? sortedStyles 
    : sortedStyles.filter(s => PRIORITY_SEGMENTS.includes(s.segment))

  const hiddenCount = sortedStyles.length - visibleStyles.length

  return (
    <section id="styles" className="py-16 bg-white">
      <div className="max-w-container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--c-navy)' }}>
            Выберите формат <span style={{ color: 'var(--c-primary)' }}>путешествия</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
            Один регион — разные сценарии. Выбирайте по темпу и уровню сервиса.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleStyles?.map?.((style, i) => {
              const Icon = style?.icon
              const isActive = activeSegment === style.segment
              return (
                <motion.article
                  key={style.segment}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className={`group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 cursor-pointer ${
                    isActive ? 'border-ocean ring-2 ring-ocean/20' : 'border-accent/10'
                  }`}
                  onClick={() => handleCardClick(style.segment)}
                >
                  <div className="block">
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      <Image
                        src={style?.image ?? ''}
                        alt={style?.title ?? ''}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      
                      {/* Badge */}
                      <div className="absolute top-3 left-3">
                        <span className={`px-3 py-1 rounded-full ${style?.badgeColor} text-white text-xs font-semibold shadow-lg flex items-center gap-1.5`}>
                          {Icon && <Icon className="w-3.5 h-3.5" />}
                          {style?.badge}
                        </span>
                      </div>
                      
                      {/* Title on image */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-xl font-bold text-white">{style?.title}</h3>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--c-text-2)' }}>
                        {style?.description}
                      </p>
                      
                      <div className="inline-flex items-center text-sm font-semibold group-hover:underline w-full justify-center py-2.5 rounded-lg border transition-colors" style={{ 
                        color: 'var(--c-primary)',
                        borderColor: 'rgba(14, 90, 90, 0.2)',
                        backgroundColor: 'rgba(14, 90, 90, 0.03)'
                      }}>
                        {style?.cta} →
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Кнопка "Показать все форматы" */}
        {hiddenCount > 0 && !showAll && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8"
          >
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg"
              style={{ 
                color: 'var(--c-primary)',
                backgroundColor: 'rgba(14, 90, 90, 0.08)',
                border: '1px solid rgba(14, 90, 90, 0.2)'
              }}
            >
              <ChevronDown className="w-5 h-5" />
              Показать все форматы (+{hiddenCount})
            </button>
          </motion.div>
        )}

        {/* Кнопка "Скрыть" */}
        {showAll && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8"
          >
            <button
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg"
              style={{ 
                color: 'var(--c-text-2)',
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
                border: '1px solid rgba(0, 0, 0, 0.1)'
              }}
            >
              <ChevronUp className="w-5 h-5" />
              Показать основные
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
