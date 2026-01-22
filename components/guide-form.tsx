'use client'

import { motion } from 'framer-motion'
import { Send, CheckCircle, MessageCircle, Phone, MapPin, Calendar, Users, Sparkles } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'
import { useTranslation } from '@/lib/i18n-context'
import { Link } from '@/lib/i18n-routing'

export default function GuideForm() {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e?.preventDefault?.()
    if (name && contact) {
      setSubmitted(true)
    }
  }

  const whatsappLink = `https://wa.me/79001234567?text=${encodeURIComponent('Hello! I want to get a travel program.')}`

  const benefits = [
    { icon: Calendar, textKey: 'guideForm.benefit1' },
    { icon: Users, textKey: 'guideForm.benefit2' },
    { icon: MapPin, textKey: 'guideForm.benefit3' },
  ]

  return (
    <section id="lead" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 relative overflow-hidden bg-[#30495E]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='https://c8.alamy.com/comp/2REP7NF/simple-seamless-pattern-abstract-geometric-backdrop-black-cross-hatch-on-white-background-repeated-geometry-texture-repeating-geometrical-subtle-2REP7NF.jpg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#B89968]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
      
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#B89968]/20 border border-[#B89968]/30 mb-6">
              <Sparkles className="w-4 h-4 text-[#B89968]" />
              <span className="text-sm font-medium text-[#B89968]">{t('guideForm.badge')}</span>
            </div>

            <h2 className="font-playfair text-[32px] md:text-[44px] lg:text-[52px] font-semibold text-white leading-[1.1] mb-6">
              {t('guideForm.title')} <span className="text-[#B89968]">{t('guideForm.titleAccent')}</span> {t('guideForm.titleEnd')}
            </h2>
            
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              {t('guideForm.subtitle')}
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#B89968]" />
                  </div>
                  <span className="text-white/90 font-medium">{t(item.textKey)}</span>
                </motion.div>
              ))}
            </div>

            {/* Trust Metrics - Compact */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-white/10">
              <div>
                <div className="text-2xl font-bold text-white">15+</div>
                <div className="text-xs text-white/60">{t('guideForm.yearsExperience')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{t('trust.tourists')}</div>
                <div className="text-xs text-white/60">{t('trust.touristsLabel')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#B89968]">{t('trust.rating')}</div>
                <div className="text-xs text-white/60">{t('guideForm.yandexRating')}</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-sm p-8 md:p-10 text-center shadow-2xl"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#3D6B5C]/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-[#3D6B5C]" />
                </div>
                <h3 className="type-h3 text-[var(--c-navy)] mb-3">
                  {t('guideForm.thankYouTitle')}
                </h3>
                <p className="text-[var(--c-text-2)] mb-2">
                  {t('guideForm.thankYouText')}
                </p>
                <p className="text-sm text-[var(--c-text-2)]">
                  {t('guideForm.thankYouSubtext')}
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-sm p-6 md:p-8 shadow-2xl"
              >
                {/* Form Header */}
                <div className="text-center mb-6">
                  <h3 className="type-h3 text-[var(--c-navy)] mb-2">
                    {t('guideForm.formTitle')}
                  </h3>
                  <p className="text-sm text-[var(--c-text-2)]">
                    {t('form.responseTime')}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1.5">
                      {t('form.name')}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e?.target?.value ?? '')}
                      placeholder={t('form.namePlaceholder')}
                      className="w-full px-4 py-3 rounded-sm border border-[#E5E7EB] focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-[var(--c-navy)] placeholder:text-[#9CA3AF]"
                      required
                    />
                  </div>

                  {/* Contact */}
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1.5">
                      {t('form.phone')}
                    </label>
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e?.target?.value ?? '')}
                      placeholder={t('form.phonePlaceholder')}
                      className="w-full px-4 py-3 rounded-sm border border-[#E5E7EB] focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-[var(--c-navy)] placeholder:text-[#9CA3AF]"
                      required
                    />
                  </div>

                  {/* Comment */}
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1.5">
                      {t('form.comment')} <span className="text-[#9CA3AF] font-normal">{t('form.commentOptional')}</span>
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e?.target?.value ?? '')}
                      placeholder={t('form.commentPlaceholder')}
                      rows={3}
                      className="w-full px-4 py-3 rounded-sm border border-[#E5E7EB] focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all text-[var(--c-navy)] placeholder:text-[#9CA3AF] resize-none"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full mt-6 py-4 rounded-sm bg-primary text-white font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  {t('form.getProgram')}
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3 my-5">
                  <div className="flex-1 h-px bg-[#E5E7EB]" />
                  <span className="text-xs text-[#9CA3AF]">{t('form.orWriteUs')}</span>
                  <div className="flex-1 h-px bg-[#E5E7EB]" />
                </div>

                {/* Messengers */}
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-sm border border-[#E5E7EB] flex items-center justify-center gap-2 text-sm font-medium text-[#374151] hover:border-[#25D366] hover:text-[#25D366] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t('form.whatsapp')}
                  </a>
                  <a
                    href="tel:+74242337878"
                    className="py-3 px-4 rounded-sm border border-[#E5E7EB] flex items-center justify-center gap-2 text-sm font-medium text-[#374151] hover:border-primary hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {t('form.call')}
                  </a>
                </div>

                {/* Privacy */}
                <p className="text-xs text-center text-[#9CA3AF] mt-5">
                  {t('form.privacyText')}{' '}
                  <Link href="/privacy" className="text-[#30495E] hover:underline">
                    {t('form.privacyLink')}
                  </Link>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
