'use client'

import { motion } from 'framer-motion'
import { Quote, Award, Users, MapPin, Calendar } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n-context'

const statIcons = [Calendar, Users, MapPin, Award]
const expertImages = [
  '/experts/ivan-petrov.webp',
  '/experts/anna-smirnova.webp',
  '/experts/sergey-nikolaev.webp',
  '/experts/ekaterina-li.webp',
]

export default function AboutTeam() {
  const { t } = useTranslation()

  const experts = t('aboutTeam.experts') as Array<{
    name: string
    role: string
    experience: string
    quote: string
  }>

  const statsValues = ['15+', '12 000+', '50+', '5.0']
  const statsLabels = [
    t('aboutTeam.stats.years'),
    t('aboutTeam.stats.tourists'),
    t('aboutTeam.stats.routes'),
    t('aboutTeam.stats.rating'),
  ]

  return (
    <section id="about" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('aboutTeam.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 text-[var(--c-navy)] mb-4">
            {t('aboutTeam.title')}
          </h2>
          <p className="text-[var(--c-text-2)] max-w-2xl mx-auto text-base md:text-lg">
            {t('aboutTeam.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/team-photo.webp"
                alt="SakhTravel Team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex gap-2">
                  <span className="px-3 py-1.5 bg-white/95 text-[#30495E] text-xs font-semibold rounded">
                    {t('aboutTeam.rto')}
                  </span>
                  <span className="px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded">
                    {t('aboutTeam.licensedOperator')}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h3 className="type-h3 text-[var(--c-navy)] mb-4">
              {t('aboutTeam.companyTitle')}
            </h3>
            <p className="text-[var(--c-text-2)] leading-relaxed mb-4">
              {t('aboutTeam.companyText1')}
            </p>
            <p className="text-[var(--c-text-2)] leading-relaxed mb-6">
              {t('aboutTeam.companyText2')}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {statsValues.map((value, index) => {
                const Icon = statIcons[index]
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-3 bg-[#f8f9fa] rounded-lg"
                  >
                    <Icon className="w-5 h-5 mx-auto mb-2 text-[#B89968]" />
                    <div className="text-xl md:text-2xl font-bold text-[#30495E]">{value}</div>
                    <div className="text-xs text-[var(--c-text-2)]">{statsLabels[index]}</div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="type-h3 text-[var(--c-navy)] text-center mb-8"
        >
          {t('aboutTeam.expertsTitle')} <span className="text-[#30495E]">{t('aboutTeam.expertsTitleAccent')}</span>
        </motion.h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {experts.map((expert, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-[#E5E7EB] hover:border-[#CBD5E1]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={expertImages[i]}
                  alt={expert.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-3 left-3">
                  <span className="px-2 py-1 bg-[#B89968] text-white text-[10px] font-medium rounded">
                    {expert.experience}
                  </span>
                </div>
              </div>
              
              <div className="p-4">
                <h4 className="text-base font-bold text-[var(--c-navy)] mb-0.5">{expert.name}</h4>
                <p className="text-xs text-[var(--c-text-2)] mb-3">{expert.role}</p>
                
                <div className="relative pl-4 border-l-2 border-[#B89968]/30">
                  <Quote className="absolute -left-1.5 top-0 w-3 h-3 text-[#B89968]" />
                  <p className="text-xs text-[var(--c-text-2)] italic leading-relaxed">
                    {expert.quote}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
