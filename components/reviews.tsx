'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronRight, BadgeCheck } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n-context'

interface RatingData {
  id: string
  platform: string
  rating: number
  reviewCount: number
  lastUpdated: string
}

const avatars = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
]

export default function Reviews() {
  const { t } = useTranslation()
  const [currentReview, setCurrentReview] = useState(0)
  const [ratings, setRatings] = useState<{ yandex?: RatingData; '2gis'?: RatingData }>({})
  const [isLoading, setIsLoading] = useState(true)

  const reviewItems = t('reviews.items') as Array<{
    name: string
    age: string
    tour: string
    text: string
    highlight: string
  }>

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const response = await fetch('/api/ratings')
        const data = await response.json()
        
        if (data.success && data.ratings) {
          const ratingsMap: { yandex?: RatingData; '2gis'?: RatingData } = {}
          data.ratings.forEach((rating: RatingData) => {
            if (rating.platform === 'yandex') {
              ratingsMap.yandex = rating
            } else if (rating.platform === '2gis') {
              ratingsMap['2gis'] = rating
            }
          })
          setRatings(ratingsMap)
        }
      } catch (error) {
        console.error('Failed to fetch ratings:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRatings()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviewItems.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [reviewItems.length])

  const currentItem = reviewItems[currentReview]

  return (
    <section id="reviews" className="py-12 md:py-16 lg:py-20 relative overflow-hidden bg-white">
      <div className="max-w-container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('reviews.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 text-[var(--c-navy)]">
            {t('reviews.title')} <span className="text-primary">{t('reviews.titleAccent')}</span> {t('reviews.titleEnd')}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-6 mb-10"
        >
          <a 
            href="https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 hover:opacity-70 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FC3F1D] flex items-center justify-center">
              <span className="text-white font-bold text-sm">Я</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-semibold text-[var(--c-navy)]">
                {isLoading ? '5.0' : (ratings.yandex?.rating.toFixed(1) || '5.0')}
              </span>
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-xs text-[var(--c-text-2)] hidden sm:inline">
                {isLoading ? '328' : (ratings.yandex?.reviewCount || 328)}
              </span>
            </div>
          </a>

          <div className="w-px h-5 bg-border" />

          <a 
            href="https://2gis.ru/yuzhnosakhalinsk/firm/70000001029558906/tab/reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 hover:opacity-70 transition-opacity"
          >
            <div className="w-8 h-8 rounded-lg bg-[#00A550] flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">2GIS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-semibold text-[var(--c-navy)]">
                {isLoading ? '4.9' : (ratings['2gis']?.rating.toFixed(1) || '4.9')}
              </span>
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-xs text-[var(--c-text-2)] hidden sm:inline">
                {isLoading ? '168' : (ratings['2gis']?.reviewCount || 168)}
              </span>
            </div>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="relative rounded-2xl bg-white border border-border/50 shadow-sm p-6 md:p-8">
            <div className="absolute top-4 left-4 text-primary/10 text-5xl font-serif leading-none">"</div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                <blockquote className="mb-6 pl-6">
                  <p className="text-lg md:text-xl text-[var(--c-navy)] font-light leading-relaxed">
                    {currentItem?.text}
                  </p>
                </blockquote>

                <div className="flex items-center justify-between gap-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary/20">
                      <Image
                        src={avatars[currentReview] || avatars[0]}
                        alt={currentItem?.name || ''}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-medium text-[var(--c-navy)]">{currentItem?.name}</span>
                        <BadgeCheck className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-xs text-[var(--c-text-2)]">{currentItem?.tour}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden sm:flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="flex gap-1.5">
                      {reviewItems.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentReview(i)}
                          className={`transition-all duration-300 rounded-full ${
                            i === currentReview 
                              ? 'w-5 h-1.5 bg-primary' 
                              : 'w-1.5 h-1.5 bg-accent/20 hover:bg-accent/40'
                          }`}
                          aria-label={`${t('reviews.reviewLabel')} ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <a
            href="#lead"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium transition-colors group"
          >
            {t('reviews.cta')}
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
