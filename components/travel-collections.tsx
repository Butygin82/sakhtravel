'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'
import { useTranslation } from '@/lib/i18n-context'
import { Link } from '@/lib/i18n-routing'

interface Collection {
  id: string
  titleKey: string
  subtitleKey: string
  badgeKey?: string
  image: string
  href: string
}

const COLLECTIONS: Collection[] = [
  {
    id: 'family',
    titleKey: 'collections.family',
    subtitleKey: 'collections.familyDesc',
    image: '/travel-styles/family.webp',
    href: '#tours'
  },
  {
    id: 'cruise',
    titleKey: 'collections.cruise',
    subtitleKey: 'collections.cruiseDesc',
    badgeKey: 'common.popular',
    image: '/travel-styles/cruise.webp',
    href: '#tours'
  },
  {
    id: 'mice',
    titleKey: 'collections.mice',
    subtitleKey: 'collections.miceDesc',
    badgeKey: 'common.forBusiness',
    image: '/travel-styles/corporate.webp',
    href: '#tours'
  },
  {
    id: 'fishing',
    titleKey: 'collections.fishing',
    subtitleKey: 'collections.fishingDesc',
    image: '/travel-styles/fishing.webp',
    href: '#tours'
  },
  {
    id: 'may-holidays',
    titleKey: 'collections.mayHolidays',
    subtitleKey: 'collections.mayHolidaysDesc',
    badgeKey: 'common.seasonal',
    image: '/travel-styles/active.webp',
    href: '#tours'
  },
  {
    id: 'march-8',
    titleKey: 'collections.march8',
    subtitleKey: 'collections.march8Desc',
    badgeKey: 'common.seasonal',
    image: '/travel-styles/premium.webp',
    href: '#tours'
  },
]

export default function TravelCollections() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()

  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Заголовок секции */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('collections.label')}</span>
          </div>
          <h2 className="type-h2 text-[var(--c-navy)] mb-4">
            {t('collections.title')}
          </h2>
          <p className="text-[var(--c-text-2)] max-w-2xl text-base md:text-lg">
            {t('collections.subtitle')}
          </p>
        </motion.div>

        {/* Горизонтальный скролл карточек */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-5 px-5 md:-mx-6 md:px-6"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              overscrollBehaviorX: 'contain',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {COLLECTIONS.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-none w-[calc(50%-10px)] lg:w-[calc(25%-15px)] snap-start"
              >
                <Link
                  href={collection.href}
                  className="group relative block h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] rounded overflow-hidden border border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] hover:border-[#CBD5E1] transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Фоновое изображение */}
                  <Image
                    src={collection.image}
                    alt={t(collection.titleKey)}
                    fill
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110 will-change-transform pointer-events-none"
                  />
                  
                  {/* Градиент для читаемости текста */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  
                  {/* Badge */}
                  {collection.badgeKey && (
                    <div className="absolute top-3 left-3 md:top-4 md:left-4 px-2.5 py-1 md:px-3 md:py-1.5 bg-[#B89968] text-white text-[10px] md:text-[11px] font-medium rounded-sm z-10">
                      {t(collection.badgeKey)}
                    </div>
                  )}
                  
                  {/* Контент внизу карточки */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 lg:p-6 z-10">
                    {/* Заголовок */}
                    <h3 className="text-white font-bold text-[16px] md:text-[20px] lg:text-[24px] leading-[1.15] mb-1 md:mb-2">
                      {t(collection.titleKey)}
                    </h3>
                    
                    {/* Подзаголовок */}
                    <p className="text-white/90 text-[12px] md:text-[14px] lg:text-[16px] mb-3 md:mb-4">
                      {t(collection.subtitleKey)}
                    </p>
                    
                    {/* Hover-стрелка */}
                    <div className="flex items-center gap-2 text-white text-[12px] md:text-[14px] font-semibold opacity-100 lg:opacity-0 lg:translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[400ms] ease-out">
                      <span>{t('common.viewTours')}</span>
                      <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          {/* Подсказка для свайпа на mobile */}
          <div className="flex lg:hidden items-center justify-center gap-2 mt-4 text-[var(--c-text-2)] text-xs">
            <span>{t('common.swipeHint')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}