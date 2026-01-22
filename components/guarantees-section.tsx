'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, RefreshCcw, Clock, FileCheck, Phone } from 'lucide-react'
import { useTranslation } from '@/lib/i18n-context'

const icons = [RefreshCcw, ShieldCheck, Clock, FileCheck]

export default function GuaranteesSection() {
  const { t } = useTranslation()

  const items = t('guarantees.items') as Array<{
    title: string
    description: string
  }>

  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('guarantees.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 mb-3" style={{ color: 'var(--c-navy)' }}>
            {t('guarantees.title')} <span style={{ color: 'var(--c-primary)' }}>{t('guarantees.titleAccent')}</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
            {t('guarantees.subtitle')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {items.map((item, index) => {
            const Icon = icons[index] || ShieldCheck
            const isHighlight = index === 0
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  isHighlight ? 'bg-[#f8f9fa] border-2 shadow-md' : 'bg-[#f8f9fa] border border-[#E5E7EB] hover:border-[#CBD5E1]'
                }`}
                style={{ 
                  borderColor: isHighlight ? 'var(--c-primary)' : 'var(--c-border)',
                  boxShadow: isHighlight ? '0 4px 20px rgba(14, 90, 90, 0.15)' : undefined
                }}
              >
                {isHighlight && (
                  <div 
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'var(--c-primary)' }}
                  >
                    {t('guarantees.mainBadge')}
                  </div>
                )}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: isHighlight ? 'rgba(14, 90, 90, 0.1)' : 'var(--c-bg)' }}
                >
                  <Icon className="w-6 h-6" style={{ color: 'var(--c-primary)' }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--c-navy)' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#f8f9fa] rounded p-6 md:p-8 border border-[#E5E7EB] flex flex-col md:flex-row items-center gap-6"
          style={{ borderColor: 'var(--c-border)' }}
        >
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-lg font-bold mb-2" style={{ color: 'var(--c-navy)' }}>
              {t('guarantees.questionTitle')}
            </h4>
            <p className="text-sm" style={{ color: 'var(--c-text-2)' }}>
              {t('guarantees.questionText')}
            </p>
          </div>
          <a
            href="tel:+74242312345"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm font-medium tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            style={{ 
              background: 'var(--c-primary)',
              boxShadow: '0 4px 12px rgba(14, 90, 90, 0.25)'
            }}
          >
            <Phone className="w-5 h-5" />
            <span>+7 (4242) 31-23-45</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
