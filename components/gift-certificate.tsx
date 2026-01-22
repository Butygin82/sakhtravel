'use client'

import { motion } from 'framer-motion'
import { Gift, Heart, Sparkles, ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

const benefits = [
  'Номинал от 10 000 до 500 000 ₽',
  'Действует 1 год с момента покупки',
  'Можно применить к любому туру',
  'Красивое оформление для подарка',
]

export default function GiftCertificate() {
  return (
    <section className="py-24 md:py-[100px] lg:py-[120px]" style={{ background: 'var(--c-bg)' }}>
      <div className="max-w-container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Левая часть - текст */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Gift className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Идеальный подарок</span>
            </div>
            
            <h2 className="type-h2 mb-4" style={{ color: 'var(--c-navy)' }}>
              Сертификат на <span className="text-primary">путешествие</span>
            </h2>
            
            <p className="text-lg text-[var(--c-text-2)] mb-6">
              Подарите близким незабываемые впечатления — путешествие на край земли. 
              Сертификат SakhTravel — это возможность выбрать любой тур на Сахалин и Курилы.
            </p>
            
            <ul className="space-y-3 mb-8">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-accent">{benefit}</span>
                </li>
              ))}
            </ul>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#lead"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-white font-semibold hover:opacity-90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Gift className="w-5 h-5" />
                Заказать сертификат
              </Link>
              <Link
                href="#tours"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border-2 border-accent/20 text-accent font-semibold hover:bg-accent/5 transition-all duration-300"
              >
                Смотреть туры
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
          
          {/* Правая часть - визуал сертификата */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Премиальный сертификат */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Градиентный фон с паттерном */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332] via-[#243447] to-[#2d4158]" />
              
              {/* Декоративные геометрические элементы */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 border-[40px] border-amber-400/20 rounded-full -translate-y-32 translate-x-32" />
                <div className="absolute bottom-0 left-0 w-48 h-48 border-[30px] border-amber-400/20 rounded-full translate-y-24 -translate-x-24" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                  <div className="absolute top-8 right-12 w-3 h-3 bg-amber-400/30 rounded-full" />
                  <div className="absolute top-16 right-24 w-2 h-2 bg-amber-400/30 rounded-full" />
                  <div className="absolute bottom-12 left-16 w-3 h-3 bg-amber-400/30 rounded-full" />
                  <div className="absolute bottom-20 left-32 w-2 h-2 bg-amber-400/30 rounded-full" />
                </div>
              </div>
              
              {/* Золотая рамка */}
              <div className="absolute inset-4 rounded-2xl border-2 border-amber-400/30" />
              
              {/* Контент сертификата */}
              <div className="relative z-10 p-8 text-white">
                {/* Хедер с логотипом */}
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                      <Gift className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="text-xs tracking-wider text-amber-400 font-medium uppercase">SakhTravel</div>
                      <div className="text-lg font-bold text-white">Подарочный сертификат</div>
                    </div>
                  </div>
                  <Sparkles className="w-6 h-6 text-amber-400" />
                </div>
                
                {/* Номинал */}
                <div className="mb-8 pb-8 border-b border-white/10">
                  <div className="text-xs tracking-widest text-amber-400/80 uppercase mb-2 font-medium">Номинал сертификата</div>
                  <div className="flex items-baseline gap-2">
                    <div className="text-5xl font-bold bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                      50 000
                    </div>
                    <div className="text-3xl font-semibold text-amber-400">₽</div>
                  </div>
                </div>
                
                {/* Информационные блоки */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="text-xs text-white/50 mb-1 tracking-wide">Срок действия</div>
                    <div className="text-base font-semibold text-white">до 31.12.2026</div>
                  </div>
                  <div>
                    <div className="text-xs text-white/50 mb-1 tracking-wide">Получатель</div>
                    <div className="text-base font-semibold text-white">Любимый человек</div>
                  </div>
                </div>
                
                {/* Футер */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-400 to-pink-500 flex items-center justify-center shadow-lg shadow-red-500/20">
                      <Heart className="w-4 h-4 text-white" fill="currentColor" />
                    </div>
                    <span className="text-sm text-white/80">Впечатления на всю жизнь</span>
                  </div>
                  <div className="text-xs text-amber-400/60 font-mono tracking-wider">№ SC-2025-001</div>
                </div>
              </div>
              
              {/* Тонкий золотой акцент снизу */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            </div>
            
            {/* Мягкая тень под сертификатом */}
            <div className="absolute -bottom-6 left-8 right-8 h-12 bg-gradient-to-b from-accent/20 to-transparent rounded-3xl blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
