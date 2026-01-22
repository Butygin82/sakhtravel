'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useTranslation } from '@/lib/i18n-context'

export default function ComfortFAQ() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = t('comfortFaq.items') as Array<{
    question: string
    answer: string
    highlight?: string
  }>

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('[data-faq-button]')) {
        setOpenIndex(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="comfort-details" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#B89968] font-medium">
              {t('comfortFaq.label')}
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 text-[var(--c-navy)] mb-3">
            {t('comfortFaq.title')}
          </h2>
          <p className="text-[var(--c-text-2)] max-w-xl mx-auto text-base">
            {t('comfortFaq.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-3 md:gap-4">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div
                className={`border rounded-xl overflow-hidden transition-all duration-300 bg-white ${
                  openIndex === index
                    ? 'border-[#B89968]/50 shadow-md ring-1 ring-[#B89968]/20'
                    : 'border-[#E8ECF0] hover:border-[#B89968]/30 hover:shadow-sm'
                }`}
              >
                <button
                  data-faq-button
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-start justify-between p-4 text-left transition-colors"
                >
                  <div className="flex-1 pr-3">
                    <span className="font-medium text-[var(--c-navy)] text-[15px] leading-snug block">
                      {item.question}
                    </span>
                    {item.highlight && openIndex !== index && (
                      <span className="text-xs text-[#B89968] mt-1 block">
                        {item.highlight}
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B89968] flex-shrink-0 mt-0.5 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-0">
                        <div className="border-t border-[#E8ECF0] pt-3">
                          <p className="text-[var(--c-text-2)] text-sm leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-[var(--c-text-2)] mb-4">
            {t('comfortFaq.ctaText')}
          </p>
          <a
            href="#lead"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-white text-sm font-medium hover:opacity-90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {t('comfortFaq.cta')}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
