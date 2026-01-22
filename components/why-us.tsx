'use client'

import { motion } from 'framer-motion'
import { useTranslation } from '@/lib/i18n-context'

export default function WhyUs() {
  const { t } = useTranslation()
  
  return (
    <section className="relative pt-12 md:pt-16 lg:pt-20 pb-12 md:pb-16 lg:pb-20 bg-[#f8f9fa] overflow-hidden">
      <div className="relative max-w-[900px] mx-auto px-6 md:px-8">
        {/* Декоративная метка сверху */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-5 md:mb-6"
        >
          <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          <span className="text-[11px] md:text-[12px] tracking-[0.2em] uppercase text-[#B89968] font-medium">
            {t('whyUs.label')}
          </span>
          <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
        </motion.div>

        {/* Главный манифест */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <p className="text-[18px] md:text-[22px] lg:text-[26px] leading-[1.5] text-[var(--c-navy)] font-light tracking-[-0.005em]">
            <span className="text-[var(--c-navy)]">{t('whyUs.text1')}</span>{' '}
            <span className="font-semibold text-[#30495E]">{t('trust.yearsShort')}</span>{' '}
            <span className="text-[var(--c-navy)]/70">{t('whyUs.text2')}</span>{' '}
            <em className="not-italic font-medium text-[#B89968]">
              {t('whyUs.text3')}
            </em>
          </p>
        </motion.div>

        {/* Нижняя подпись */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-4 mt-6 md:mt-8"
        >
          <div className="h-px w-10 bg-[#30495E]/15" />
          <span className="text-[12px] md:text-[13px] text-[var(--c-text-2)] tracking-wider">
            {t('whyUs.since')}
          </span>
          <div className="h-px w-10 bg-[#30495E]/15" />
        </motion.div>
      </div>
    </section>
  )
}
