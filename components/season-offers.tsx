'use client'

import { motion } from 'framer-motion'
import { Sparkles, Calendar, Clock, Users, Plane, Hotel, UserCheck, MapPin, CalendarCheck, Shield, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function SeasonOffers() {
  return (
    <section className="py-24 md:py-[100px] lg:py-[120px]" style={{ background: '#FAFBFC' }}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B89968]/10 border border-[#B89968]/20 mb-5">
            <Sparkles className="w-4 h-4 text-[#B89968]" />
            <span className="text-sm font-medium text-[#B89968]">Сезон 2025</span>
          </div>
          <h2 className="font-playfair text-[32px] md:text-[40px] lg:text-[48px] font-semibold text-[var(--c-navy)] leading-tight mb-4">
            Эксклюзивные программы сезона
          </h2>
          <p className="text-lg text-[var(--c-text-2)] max-w-2xl mx-auto">
            Избранные маршруты с ограниченным числом выездов
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1: Премьера сезона */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-lg overflow-hidden shadow-lg group"
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-[#30495E]">
              <Image
                src="/season-offers/premiere2025.jpg"
                alt="Премиум эко-шале на Кунашире"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#30495E] via-[#30495E]/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 md:p-8 h-full flex flex-col justify-between min-h-[480px]">
              <div>
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#B89968]/20 border border-[#B89968]/40 mb-5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B89968]" />
                  <span className="text-xs font-semibold text-[#B89968] uppercase tracking-wide">Премьера 2025</span>
                </div>

                <h3 className="font-playfair text-2xl md:text-[28px] font-semibold text-white mb-4 leading-tight">
                  Сахалин + Кунашир: комфорт-экспедиция
                </h3>

                {/* Tour Details */}
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/80 mb-6">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#B89968]" /> 9 дней
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#B89968]" /> Июнь — сентябрь
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#B89968]" /> до 12 человек
                  </span>
                </div>

                {/* Benefits */}
                <div className="space-y-3 mb-6">
                  {[
                    { icon: Plane, text: 'Прямые перелёты и спланированные стыковки' },
                    { icon: Hotel, text: 'Отели 4* с видом на океан' },
                    { icon: UserCheck, text: 'Персональный гид на маршруте' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-[#B89968]" />
                      </div>
                      <span className="text-sm text-white/90">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-white/10">
                  <span className="text-sm text-white/60">Стоимость</span>
                  <div className="text-2xl font-semibold text-white mt-1">
                    от 195 000 ₽ <span className="text-base font-normal text-white/60">/ чел</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Link 
                href="#lead" 
                className="mt-6 w-full py-4 rounded-lg bg-white text-[#30495E] font-medium text-center flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group/btn"
              >
                Узнать программу
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </motion.article>

          {/* Card 2: Раннее планирование */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-lg overflow-hidden shadow-lg group"
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-[#3D6B5C]">
              <Image
                src="/season-offers/earlyplan.jpg"
                alt="Интерьер премиум глэмпинга на Кунашире"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D6B5C] via-[#3D6B5C]/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 md:p-8 h-full flex flex-col justify-between min-h-[480px]">
              <div>
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 mb-5">
                  <CalendarCheck className="w-3.5 h-3.5 text-white" />
                  <span className="text-xs font-semibold text-white uppercase tracking-wide">Раннее планирование</span>
                </div>

                <h3 className="font-playfair text-2xl md:text-[28px] font-semibold text-white mb-3 leading-tight">
                  Забронируйте заранее
                </h3>
                <p className="text-base text-white/80 mb-6">
                  Лучший выбор дат и размещения для вашего путешествия
                </p>

                {/* Benefits */}
                <div className="space-y-4 mb-6">
                  {[
                    { icon: Hotel, title: 'Приоритетный выбор номеров', desc: 'Лучшие виды и категории размещения' },
                    { icon: Shield, title: 'Гибкие условия переноса', desc: 'Бесплатное изменение дат до 30 дней' },
                    { icon: MapPin, title: 'Фиксация стоимости', desc: 'Защита от сезонного повышения цен' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{item.title}</div>
                        <div className="text-xs text-white/60 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Info Box */}
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <p className="text-sm text-white/90 text-center">
                    Планируйте летние путешествия уже сейчас — <br className="hidden md:block" />
                    <span className="text-white font-medium">выбор маршрутов и дат максимален</span>
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-6 space-y-3">
                <Link 
                  href="#lead" 
                  className="w-full py-4 rounded-lg bg-white text-[#3D6B5C] font-medium text-center flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group/btn"
                >
                  Обсудить даты
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
                <a 
                  href="tel:+74242337878" 
                  className="w-full py-3 rounded-lg border border-white/30 text-white text-center block hover:bg-white/10 transition-all text-sm"
                >
                  Позвонить: +7 (4242) 33-78-78
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
