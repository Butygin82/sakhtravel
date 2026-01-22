'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRef, useCallback } from 'react'
import { useTranslation } from '@/lib/i18n-context'

interface Partner {
  name: string
  logo: string
}

const PARTNERS: Partner[] = [
  { name: 'Sberbank', logo: '/partners/sberbank.png' },
  { name: 'Gazprom', logo: '/partners/gazprom.png' },
  { name: 'Sakhalin Energy', logo: '/partners/sakhalin_energy.png' },
  { name: 'Rosneft', logo: '/partners/rosneft.png' },
  { name: 'Aurora Airlines', logo: '/partners/aurora.png' },
  { name: 'VTB', logo: '/partners/vtb.png' },
  { name: 'Kaspersky Lab', logo: '/partners/kaspersky.png' },
  { name: 'Land Rover', logo: '/partners/landrover.png' },
  { name: 'RusHydro', logo: '/partners/rushydro.png' },
  { name: 'Renewal', logo: '/partners/renewal.png' },
]

export default function Partners() {
  const { t } = useTranslation()
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return
    
    const container = scrollRef.current
    const rect = container.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const containerWidth = rect.width
    
    const leftZone = containerWidth * 0.2
    const rightZone = containerWidth * 0.8
    
    let scrollSpeed = 0
    
    if (mouseX < leftZone) {
      scrollSpeed = -((leftZone - mouseX) / leftZone) * 8
    } else if (mouseX > rightZone) {
      scrollSpeed = ((mouseX - rightZone) / (containerWidth - rightZone)) * 8
    }
    
    if (scrollSpeed !== 0) {
      container.scrollLeft += scrollSpeed
    }
  }, [])

  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">{t('partners.label')}</span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="type-h2 text-[var(--c-navy)] mb-3">
            {t('partners.title')}
          </h2>
          <p className="text-[var(--c-text-2)] max-w-2xl mx-auto text-sm md:text-base">
            {t('partners.subtitle')}
          </p>
        </motion.div>

        <div className="relative">
          <div
            ref={scrollRef}
            onMouseMove={handleMouseMove}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-5 px-5 md:-mx-6 md:px-6 cursor-ew-resize"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              overscrollBehaviorX: 'contain',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {PARTNERS.map((partner, index) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group flex-none"
              >
                <div className="bg-white rounded-lg p-4 md:p-5 w-[130px] md:w-[150px] h-[80px] md:h-[90px] flex items-center justify-center border border-[#E5E7EB] hover:border-[#B89968]/50 hover:shadow-md transition-all duration-300">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={120}
                      height={50}
                      className="object-contain max-h-[45px] md:max-h-[55px] w-auto grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[var(--c-text-2)] text-xs md:text-sm mt-6"
        >
          {t('partners.note')}
        </motion.p>
      </div>
    </section>
  )
}
