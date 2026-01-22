'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Waves, Mountain, Landmark, ArrowRight, Fish, Building2, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface AdventureCategory {
  slug: string
  emoji: string
  title: string
  emotionalHook: string
  description: string
  impressions: string[]
  price: string
  cta: string
  image: string
  icon: React.ElementType
  badgeColor: string
}



// 4 основные категории впечатлений по ТЗ
const categories: AdventureCategory[] = [
  {
    slug: 'volcanoes',
    emoji: '🌋',
    title: 'Вулканы и гейзеры',
    emotionalHook: 'Почувствуйте силу земли',
    description: 'Прикоснитесь к первозданной мощи природы. Пройдите по застывшим лавовым полям, искупайтесь в горячих источниках и почувствуйте, как земля живёт под вашими ногами.',
    impressions: ['Восхождение на вулканы', 'Горячие источники', 'Лавовые поля', 'Дымящиеся кратеры'],
    price: 'от 165 000 ₽',
    cta: 'Смотреть туры',
    image: '/categories/category-volcanoes.webp',
    icon: Flame,
    badgeColor: 'bg-orange-500',
  },
  {
    slug: 'ocean',
    emoji: '🐋',
    title: 'Океан и киты',
    emotionalHook: 'Встреча с гигантами',
    description: 'Представьте: в нескольких метрах от вас из воды выпрыгивает 40-тонный кит. Сахалин и Курилы — одно из лучших мест в мире для наблюдения за китами и косатками.',
    impressions: ['Наблюдение за китами', 'Морские прогулки', 'Встреча с тюленями', 'Дикие пляжи'],
    price: 'от 195 000 ₽',
    cta: 'Смотреть туры',
    image: '/categories/category-ocean.webp',
    icon: Waves,
    badgeColor: 'bg-blue-500',
  },
  {
    slug: 'mountains',
    emoji: '🏔️',
    title: 'Горы и водопады',
    emotionalHook: 'Нетронутая дикая природа',
    description: 'Забудьте о цивилизации. Бескрайние леса, хрустальные водопады, горные озёра. Здесь вы почувствуете себя первооткрывателем.',
    impressions: ['Треккинг по тропам', 'Горные озёра', 'Реликтовые леса', 'Ночёвки под звёздами'],
    price: 'от 165 000 ₽',
    cta: 'Смотреть туры',
    image: '/categories/category-mountains.webp',
    icon: Mountain,
    badgeColor: 'bg-emerald-500',
  },
  {
    slug: 'culture',
    emoji: '🏛️',
    title: 'Культура и история',
    emotionalHook: 'Погрузитесь в местные традиции',
    description: 'Познакомьтесь с коренными народами, попробуйте традиционную кухню, посетите исторические места. Каждая встреча становится воспоминанием на всю жизнь.',
    impressions: ['Исторические места', 'Местная кухня', 'Коренные народы', 'Традиционные обряды'],
    price: 'от 155 000 ₽',
    cta: 'Смотреть туры',
    image: '/categories/category-culture.webp',
    icon: Landmark,
    badgeColor: 'bg-amber-600',
  },
]

// 2 дополнительные категории (полноценные карточки)
const additionalCategories: AdventureCategory[] = [
  {
    slug: 'fishing',
    emoji: '🎣',
    title: 'Рыбалка мечты',
    emotionalHook: 'Трофеи, о которых мечтает каждый',
    description: 'Сахалин — рай для рыбака. Лосось, форель, таймень — здесь водится рыба, которую вы видели только на фото. Опытные гиды знают места, где клёв гарантирован.',
    impressions: ['Трофейный лосось', 'Горные реки', 'Морская рыбалка', 'Уловистые места'],
    price: 'от 195 000 ₽',
    cta: 'Смотреть туры',
    image: '/categories/category-fishing.webp',
    icon: Fish,
    badgeColor: 'bg-cyan-600',
  },
  {
    slug: 'corporate',
    emoji: '🏢',
    title: 'Корпоративные приключения',
    emotionalHook: 'Тимбилдинг на краю света',
    description: 'Забудьте про скучные офисные мероприятия. Ваша команда покорит вулкан, сплавится по реке и встретит рассвет над океаном. После такого коллектив станет настоящей командой.',
    impressions: ['Тимбилдинг', 'Корпоративы', 'Награждение лучших', 'Стратсессии'],
    price: 'по запросу',
    cta: 'Запросить КП',
    image: '/categories/category-corporate.webp',
    icon: Building2,
    badgeColor: 'bg-slate-600',
  },
]

export default function TravelStylesV2() {
  const [showAll, setShowAll] = useState(false)

  return (
    <section className="py-20 md:py-[120px] bg-[#f8f9fa]">
      <div className="max-w-container mx-auto px-5 md:px-6">
        {/* Заголовок секции */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-[36px] font-bold text-navy mb-4 leading-[1.15] tracking-[-0.015em]">
            Выберите своё приключение
          </h2>
          <p className="text-[var(--c-text-2)] max-w-2xl mx-auto text-base md:text-lg">
            Сахалин и Курилы — это тысячи впечатлений. Выберите то, что откликается вашей душе
          </p>
        </motion.div>

        {/* Сетка карточек: 2 колонки по ТЗ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, i) => {
            const Icon = category.icon
            
            return (
              <motion.article
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="adventure-card group relative bg-white rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12),0_8px_16px_rgba(0,0,0,0.08)] transition-all duration-[400ms] ease-out hover:-translate-y-2 hover:scale-[1.02] will-change-transform"
              >
                {/* Изображение с zoom эффектом: высота 280px desktop, 240px tablet, 220px mobile */}
                <div className="relative h-[220px] md:h-[240px] lg:h-[280px] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
                  />
                  {/* Градиент */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
                  {/* Эмодзи бейдж */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1.5 rounded-full text-white text-sm font-semibold ${category.badgeColor} flex items-center gap-1.5`}>
                      <span>{category.emoji}</span>
                      <span className="hidden sm:inline">{category.price}</span>
                    </span>
                  </div>
                  
                  {/* Название на изображении */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2.5 text-white">
                      <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg leading-tight">{category.title}</h3>
                        <p className="text-sm text-white/80">{category.emotionalHook}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Контент */}
                <div className="p-5">
                  {/* Описание */}
                  <p className="text-sm text-[var(--c-text-2)] mb-4 line-clamp-3">
                    {category.description}
                  </p>
                  
                  {/* Впечатления */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {category.impressions.slice(0, 3).map((impression, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 rounded-md bg-[#0A5F5F]/10 text-[#0A5F5F] text-xs font-medium"
                      >
                        {impression}
                      </span>
                    ))}
                  </div>
                  
                  {/* Цена и CTA кнопка coral */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-lg font-bold text-[#0A5F5F] sm:hidden">{category.price}</span>
                    <Link
                      href="#tours"
                      className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff6b6b] text-white font-semibold text-sm rounded-xl shadow-[0_4px_12px_rgba(255,107,107,0.3)] hover:bg-[#ff5252] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,107,107,0.4)] transition-all duration-[400ms] ease-out ml-auto"
                    >
                      {category.cta}
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Кнопка "Смотреть все впечатления" */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowAll(!showAll)}
            className="group inline-flex items-center gap-2 px-6 py-3 bg-white rounded-xl border-2 border-[#0A5F5F]/20 text-[#0A5F5F] font-semibold hover:border-[#0A5F5F] hover:bg-[#0A5F5F]/5 transition-all duration-300"
          >
            {showAll ? 'Скрыть' : 'Смотреть все впечатления'}
            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Дополнительные категории (скрыты по умолчанию) */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                {additionalCategories.map((category, i) => {
                  const Icon = category.icon
                  return (
                    <motion.article
                      key={category.slug}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="adventure-card group relative bg-white rounded-2xl overflow-hidden cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12),0_8px_16px_rgba(0,0,0,0.08)] transition-all duration-[400ms] ease-out hover:-translate-y-2 hover:scale-[1.02] will-change-transform"
                    >
                      {/* Изображение с zoom эффектом */}
                      <div className="relative h-[220px] md:h-[240px] lg:h-[280px] overflow-hidden">
                        <Image
                          src={category.image}
                          alt={category.title}
                          fill
                          className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
                        />
                        {/* Градиент */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                        
                        {/* Эмодзи бейдж */}
                        <div className="absolute top-3 left-3">
                          <span className={`px-3 py-1.5 rounded-full text-white text-sm font-semibold ${category.badgeColor} flex items-center gap-1.5`}>
                            <span>{category.emoji}</span>
                            <span className="hidden sm:inline">{category.price}</span>
                          </span>
                        </div>
                        
                        {/* Название на изображении */}
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="flex items-center gap-2.5 text-white">
                            <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="font-bold text-lg leading-tight">{category.title}</h3>
                              <p className="text-sm text-white/80">{category.emotionalHook}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Контент */}
                      <div className="p-5">
                        {/* Описание */}
                        <p className="text-sm text-[var(--c-text-2)] mb-4 line-clamp-3">
                          {category.description}
                        </p>
                        
                        {/* Впечатления */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {category.impressions.slice(0, 3).map((impression, idx) => (
                            <span 
                              key={idx}
                              className="px-2 py-1 rounded-md bg-[#0A5F5F]/10 text-[#0A5F5F] text-xs font-medium"
                            >
                              {impression}
                            </span>
                          ))}
                        </div>
                        
                        {/* Цена и CTA кнопка coral */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                          <span className="text-lg font-bold text-[#0A5F5F] sm:hidden">{category.price}</span>
                          <Link
                            href="#tours"
                            className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff6b6b] text-white font-semibold text-sm rounded-xl shadow-[0_4px_12px_rgba(255,107,107,0.3)] hover:bg-[#ff5252] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,107,107,0.4)] transition-all duration-[400ms] ease-out ml-auto"
                          >
                            {category.cta}
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
