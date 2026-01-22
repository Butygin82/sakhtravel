'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, ArrowRight, Flame, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n-context'
import { Link } from '@/lib/i18n-routing'

interface Tour {
  image: string
  titleKey: string
  locationKey: string
  locationColor: string
  durationDays: number
  groupSizeKey: string
  descriptionKey: string
  price: string
  badge: 'hit' | 'new'
}

const toursData: Tour[] = [
  {
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    titleKey: 'popularTours.tour1Title',
    locationKey: 'popularTours.location.sakhalin',
    locationColor: '#30495E',
    durationDays: 7,
    groupSizeKey: 'popularTours.groupSize.upTo12',
    descriptionKey: 'popularTours.tour1Desc',
    price: '89 000',
    badge: 'hit',
  },
  {
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
    titleKey: 'popularTours.tour2Title',
    locationKey: 'popularTours.location.kurils',
    locationColor: '#e17055',
    durationDays: 9,
    groupSizeKey: 'popularTours.groupSize.miniGroup',
    descriptionKey: 'popularTours.tour2Desc',
    price: '185 000',
    badge: 'new',
  },
  {
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
    titleKey: 'popularTours.tour3Title',
    locationKey: 'popularTours.location.sakhalin',
    locationColor: '#30495E',
    durationDays: 8,
    groupSizeKey: 'popularTours.groupSize.family',
    descriptionKey: 'popularTours.tour3Desc',
    price: '95 000',
    badge: 'hit',
  },
  {
    image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&h=600&fit=crop',
    titleKey: 'popularTours.tour4Title',
    locationKey: 'popularTours.location.kurils',
    locationColor: '#e17055',
    durationDays: 10,
    groupSizeKey: 'popularTours.groupSize.upTo10',
    descriptionKey: 'popularTours.tour4Desc',
    price: '219 000',
    badge: 'new',
  },
]

export default function PopularTours() {
  const { t } = useTranslation()
  
  return (
    <section id="tours" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('popularTours.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 mb-4 text-[var(--c-navy)]">
            {t('popularTours.title')}
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto text-[var(--c-text-2)]">
            {t('popularTours.subtitle')}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-12">
          {toursData.map((tour, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-white rounded overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[#E5E7EB] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:border-[#CBD5E1] transition-all duration-[400ms] ease-out hover:-translate-y-1 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={t(tour.titleKey)}
                  fill
                  className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  {tour.badge === 'hit' ? (
                    <div className="bg-[#B89968]/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-sm text-xs font-medium tracking-wider uppercase flex items-center gap-1.5">
                      <Flame className="w-3 h-3" />
                      <span>{t('common.popular')}</span>
                    </div>
                  ) : (
                    <div className="bg-[#30495E]/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-sm text-xs font-medium tracking-wider uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      <span>{t('common.new')}</span>
                    </div>
                  )}
                </div>

                {/* Duration badge */}
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-sm text-xs font-medium flex items-center gap-1.5" style={{ color: 'var(--c-navy)' }}>
                  <Clock className="w-3.5 h-3.5" style={{ color: 'var(--c-primary)' }} />
                  {tour.durationDays} {t('common.days')}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                {/* Location */}
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="w-4 h-4" style={{ color: tour.locationColor }} />
                  <span className="text-sm font-medium" style={{ color: tour.locationColor }}>
                    {t(tour.locationKey)}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-[17px] md:text-lg font-bold mb-2 leading-snug group-hover:text-[#30495E] transition-colors" style={{ color: 'var(--c-navy)' }}>
                  {t(tour.titleKey)}
                </h3>
                
                {/* Description */}
                <p className="text-sm mb-4 flex-grow" style={{ color: 'var(--c-text-2)' }}>
                  {t(tour.descriptionKey)}
                </p>
                
                {/* Price Block */}
                <Link
                  href="#lead"
                  className="block w-full py-2 px-3 rounded-sm border text-center transition-all duration-300 hover:border-[#30495E] hover:bg-[#30495E]/5"
                  style={{ borderColor: 'var(--c-border)' }}
                >
                  <span className="flex items-baseline justify-center gap-1">
                    <span className="text-sm font-normal text-[#687280]">{t('common.from')}</span>
                    <span className="text-xl font-semibold tracking-[0.02em] text-[#1A1F24]">{tour.price}</span>
                    <span className="text-base font-semibold text-[#B89968]">{t('common.rubles')}</span>
                    <span className="text-sm font-normal text-[#687280]">{t('common.perPerson')}</span>
                  </span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link 
            href="#lead" 
            className="px-8 py-4 rounded-sm text-white text-base font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg flex items-center gap-2"
            style={{ backgroundColor: '#30495E' }}
          >
            {t('popularTours.ctaButton')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
