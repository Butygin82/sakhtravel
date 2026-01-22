'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MessageCircle, X, Send, CheckCircle } from 'lucide-react'
import { Link } from '@/lib/i18n-routing'
import { useTranslation } from '@/lib/i18n-context'

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

export default function StickyCTAMobile() {
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone && name) {
      setSubmitted(true)
      setTimeout(() => {
        setIsModalOpen(false)
        setSubmitted(false)
        setPhone('')
        setName('')
      }, 2000)
    }
  }

  if (!mounted) return null

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-[997] md:hidden"
          >
            <div className="bg-white border-t border-stone-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] px-2 py-2 safe-area-pb">
              <div className="flex gap-1.5">
                <a
                  href="tel:+74242312345"
                  className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 px-2 bg-stone-100 rounded-xl active:bg-stone-200 transition-colors"
                >
                  <Phone className="w-5 h-5 text-stone-700" />
                  <span className="text-[10px] font-medium text-stone-600">{t('stickyCta.call')}</span>
                </a>

                <a
                  href="https://wa.me/74242312345"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 px-2 bg-[#25D366]/10 rounded-xl active:bg-[#25D366]/20 transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  <span className="text-[10px] font-medium text-[#25D366]">{t('stickyCta.whatsapp')}</span>
                </a>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex-[1.5] flex items-center justify-center gap-2 py-3 px-4 rounded-sm font-medium text-white active:scale-[0.98] transition-all duration-300"
                  style={{ backgroundColor: '#30495E' }}
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">{t('stickyCta.request')}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-end md:items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50"
              onClick={() => setIsModalOpen(false)}
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full md:max-w-md bg-white rounded-t-3xl md:rounded-3xl p-6 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-stone-900 mb-2">{t('stickyCta.successTitle')}</h3>
                    <p className="text-stone-600">{t('stickyCta.successText')}</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                  >
                    <h3 className="text-2xl font-bold text-stone-900 mb-2 pr-8">{t('stickyCta.modalTitle')}</h3>
                    <p className="text-stone-600 mb-6">{t('stickyCta.modalSubtitle')}</p>

                    <div className="space-y-4 mb-6">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('stickyCta.namePlaceholder')}
                        required
                        className="w-full px-4 py-4 text-base border-2 border-stone-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t('stickyCta.phonePlaceholder')}
                        required
                        className="w-full px-4 py-4 text-base border-2 border-stone-200 rounded-xl focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-6 text-base font-medium tracking-wide text-white rounded-sm flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98]"
                      style={{ backgroundColor: '#30495E' }}
                    >
                      <span>{t('stickyCta.submitButton')}</span>
                      <Send className="w-5 h-5" />
                    </button>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-center gap-3 text-xs text-stone-500">
                        <span className="flex items-center gap-1">
                          <span className="text-green-500">✓</span> {t('stickyCta.noSpam')}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="text-green-500">✓</span> {t('stickyCta.responseTime')}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 text-center">
                        {t('stickyCta.privacyText')}{' '}
                        <Link href="/privacy" className="text-primary hover:underline">
                          {t('stickyCta.privacyLink')}
                        </Link>
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
