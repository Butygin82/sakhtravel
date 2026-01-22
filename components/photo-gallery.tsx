'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const photos = [
  {
    src: '/gallery/hero.webp',
    alt: 'Драматический пейзаж Курильских островов',
    title: 'Курильские острова',
  },
  {
    src: '/gallery/stolbchaty.webp',
    alt: 'Мыс Столбчатый — базальтовые столбы на Кунашире',
    title: 'Мыс Столбчатый',
  },
  {
    src: '/gallery/aniva.webp',
    alt: 'Легендарный маяк Анива на Сахалине',
    title: 'Маяк Анива',
  },
  {
    src: '/gallery/hotspring.webp',
    alt: 'Природные горячие источники на Курилах',
    title: 'Горячие источники',
  },
  {
    src: '/gallery/wildlife.webp',
    alt: 'Морские львы в Охотском море',
    title: 'Дикая природа',
  },
  {
    src: '/gallery/volcano.webp',
    alt: 'Действующий вулкан на Курильских островах',
    title: 'Вулканы Курил',
  },
  {
    src: '/gallery/panorama.webp',
    alt: 'Панорама побережья Сахалина',
    title: 'Панорама Сахалина',
  },
]

export default function PhotoGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)
  const goNext = () => setSelectedIndex((prev) => (prev !== null ? (prev + 1) % photos.length : null))
  const goPrev = () => setSelectedIndex((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : null))

  return (
    <section className="py-24 md:py-[100px] lg:py-[120px]" style={{ background: 'var(--c-bg)' }}>
      <div className="max-w-container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="type-h2 mb-3" style={{ color: 'var(--c-navy)' }}>Красота, которая ждёт вас</h2>
          <p className="text-[var(--c-text-2)] max-w-xl mx-auto">
            Уникальные места Сахалина и Курил — от величественных вулканов до уютных горячих источников
          </p>
        </motion.div>

        {/* Mosaic Layout: 1 large + 4 small */}
        <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
          {/* Large featured image (first photo) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={() => openLightbox(0)}
            className="col-span-4 row-span-2 relative rounded-2xl overflow-hidden cursor-pointer group bg-muted shadow-lg hover:shadow-2xl transition-shadow"
          >
            <div className="relative h-full">
              <Image
                src={photos[0]?.src}
                alt={photos[0]?.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all" />
              
              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{photos[0]?.title}</h3>
                <p className="text-white/90 text-sm md:text-base mb-3">{photos[0]?.alt}</p>
                <span className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white group-hover:underline">
                  Смотреть туры с данной локацией →
                </span>
              </div>
            </div>
          </motion.div>

          {/* Small images (2-6) */}
          {photos?.slice(1, 6)?.map?.((photo, i) => (
            <motion.div
              key={i + 1}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i + 1) * 0.1 }}
              onClick={() => openLightbox(i + 1)}
              className="col-span-2 relative rounded-xl overflow-hidden cursor-pointer group bg-muted shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={photo?.src}
                  alt={photo?.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                
                {/* Hover overlay with title */}
                <div className="absolute inset-0 flex items-end p-4">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <h4 className="text-white font-bold text-sm md:text-base mb-1">{photo?.title}</h4>
                    <p className="text-white/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      Смотреть туры с данной локацией →
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Last photo (if exists) - full width at bottom */}
          {photos[6] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              onClick={() => openLightbox(6)}
              className="col-span-4 md:col-span-6 relative rounded-xl overflow-hidden cursor-pointer group bg-muted shadow-md hover:shadow-xl transition-all"
            >
              <div className="relative aspect-[21/9] md:aspect-[24/9]">
                <Image
                  src={photos[6]?.src}
                  alt={photos[6]?.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40 group-hover:from-black/70 transition-all" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white transform group-hover:scale-105 transition-transform">
                    <h4 className="text-xl md:text-2xl font-bold mb-2">{photos[6]?.title}</h4>
                    <p className="text-white/90 text-sm mb-2">{photos[6]?.alt}</p>
                    <p className="text-white/80 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      Смотреть туры с данной локацией →
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Lightbox */}
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={(e) => { e?.stopPropagation?.(); closeLightbox(); }}
              className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            >
              <X className="w-8 h-8" />
            </button>
            <button
              onClick={(e) => { e?.stopPropagation?.(); goPrev(); }}
              className="absolute left-4 text-white/80 hover:text-white p-2"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button
              onClick={(e) => { e?.stopPropagation?.(); goNext(); }}
              className="absolute right-4 text-white/80 hover:text-white p-2"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
            <div className="relative max-w-4xl max-h-[80vh] w-full aspect-[4/3]" onClick={(e) => e?.stopPropagation?.()}>
              <Image
                src={photos[selectedIndex]?.src ?? ''}
                alt={photos[selectedIndex]?.alt ?? ''}
                fill
                className="object-contain"
              />
              <div className="absolute bottom-4 left-0 right-0 text-center text-white">
                <p className="font-medium text-lg">{photos[selectedIndex]?.title}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
