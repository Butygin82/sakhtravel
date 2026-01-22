'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Phone, FileText, Shield, ArrowRight } from 'lucide-react'
import { Link } from '@/lib/i18n-routing'
import { useTranslation } from '@/lib/i18n-context'

const stepIcons = [MessageSquare, Phone, FileText, Shield]

export default function HowWeWork() {
  const { t } = useTranslation()

  const steps = t('howWeWork.steps') as Array<{
    title: string
    description: string
    number: string
  }>

  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('howWeWork.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 mb-3" style={{ color: 'var(--c-navy)' }}>
            {t('howWeWork.title')} <span style={{ color: 'var(--c-primary)' }}>{t('howWeWork.titleAccent')}</span> {t('howWeWork.titleEnd')}
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--c-text-2)' }}>
            {t('howWeWork.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = stepIcons[index] || MessageSquare
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative bg-white rounded p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-[#E5E7EB] hover:border-[#CBD5E1] group"
              >
                <div 
                  className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg"
                  style={{ backgroundColor: 'var(--c-primary)' }}
                >
                  {step.number}
                </div>

                <div className="mb-4">
                  <div 
                    className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: 'rgba(14, 90, 90, 0.1)' }}
                  >
                    <Icon className="w-7 h-7" style={{ color: 'var(--c-primary)' }} />
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--c-navy)' }}>
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Link 
            href="#lead" 
            className="btn btn-primary px-8 py-4 text-base flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            {t('howWeWork.cta')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
