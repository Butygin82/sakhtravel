'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n-context'
import { Link } from '@/lib/i18n-routing'

interface Impression {
  slug: string
  titleKey: string
  subtitleKey: string
  video?: string
  poster: string
}

// 4 впечатления по ТЗ (стиль Russia Discovery с видео)
const impressionsData: Impression[] = [
  {
    slug: 'volcanoes',
    titleKey: 'impressions.volcanoes',
    subtitleKey: 'impressions.volcanoesDesc',
    poster: '/impressions/volcanoes-vertical.webp',
  },
  {
    slug: 'ocean',
    titleKey: 'impressions.ocean',
    subtitleKey: 'impressions.oceanDesc',
    video: '/impressions/videos/whales.mp4',
    poster: '/impressions/whales-vertical.webp',
  },
  {
    slug: 'mountains',
    titleKey: 'impressions.mountains',
    subtitleKey: 'impressions.mountainsDesc',
    poster: '/impressions/mountains-vertical.webp',
  },
  {
    slug: 'culture',
    titleKey: 'impressions.culture',
    subtitleKey: 'impressions.cultureDesc',
    poster: '/impressions/culture-vertical.webp',
  },
]

// Компонент карточки с видео
function VideoCard({ item, index, t }: { item: Impression; index: number; t: (key: string) => string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Автопроигрывание видео при появлении в viewport
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const title = t(item.titleKey)
  const subtitle = t(item.subtitleKey)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link
        href="#tours"
        className="impression-card group relative block h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] rounded overflow-hidden border border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] hover:border-[#CBD5E1] transition-all duration-300 hover:-translate-y-1"
      >
        {/* Видео или фото на весь фон */}
        {item.video ? (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            poster={item.poster}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
          >
            <source src={item.video} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={item.poster}
            alt={title}
            fill
            className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
          />
        )}
        
        {/* Градиент для читаемости текста */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        
        {/* Контент внизу карточки */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 lg:p-6 z-10">
          {/* Заголовок */}
          <h3 className="text-white font-bold text-[16px] md:text-[20px] lg:text-[24px] leading-[1.15] mb-1 md:mb-2">
            {title}
          </h3>
          
          {/* Подзаголовок */}
          <p className="text-white/90 text-[12px] md:text-[14px] lg:text-[16px] mb-3 md:mb-4">
            {subtitle}
          </p>
          
          {/* Hover-стрелка */}
          <div className="flex items-center gap-2 text-white text-[12px] md:text-[14px] font-semibold opacity-100 lg:opacity-0 lg:translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[400ms] ease-out">
            <span>{t('common.viewTours')}</span>
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Impressions() {
  const { t } = useTranslation()
  
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-12 md:pb-16 lg:pb-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Заголовок секции */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('impressions.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 text-[var(--c-navy)] mb-4">
            {t('impressions.title')}
          </h2>
          <p className="text-[var(--c-text-2)] max-w-2xl mx-auto text-base md:text-lg">
            {t('impressions.subtitle')}
          </p>
        </motion.div>

        {/* Сетка карточек: 4 колонки на desktop, 2 на mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
          {impressionsData.map((item, i) => (
            <VideoCard key={item.slug} item={item} index={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
