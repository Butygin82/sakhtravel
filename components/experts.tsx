'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Image from 'next/image'

const experts = [
  {
    name: 'Иван Петров',
    role: 'Гид по югу Сахалина, 10 лет в регионе',
    quote: '«Главное для меня — чтобы вы уехали с ощущением, что Сахалин стал вторым домом.»',
    image: '/experts/ivan-petrov.webp',
  },
  {
    name: 'Анна Смирнова',
    role: 'Эксперт по гастрономии и локальной кухне',
    quote: '«Лично тестирую рестораны и продукты, которые мы рекомендуем гостям.»',
    image: '/experts/anna-smirnova.webp',
  },
  {
    name: 'Сергей Николаев',
    role: 'Специалист по морской рыбалке',
    quote: '«Подбираю места и формат рыбалки под ваш уровень опыта.»',
    image: '/experts/sergey-nikolaev.webp',
  },
  {
    name: 'Екатерина Ли',
    role: 'Координатор поездок',
    quote: '«Забочусь о том, чтобы все детали поездки были учтены ещё до вашего вылета.»',
    image: '/experts/ekaterina-li.webp',
  },
]

export default function Experts() {
  return (
    <section id="experts" className="py-24 md:py-[100px] lg:py-[120px]" style={{ background: 'var(--c-bg)' }}>
      <div className="max-w-container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="type-h2 text-navy mb-3">
            Путешествуйте <span className="text-ocean">с экспертами</span> по Сахалину и Курилам
          </h2>
          <p className="text-[var(--c-text-2)] text-lg max-w-2xl mx-auto">
            Наши маршруты создают и ведут люди, которые годами живут и работают в регионе
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {experts?.map?.((expert, i) => (
            <motion.article
              key={expert?.name ?? i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-[#E5E7EB] hover:border-[#CBD5E1]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={expert?.image ?? ''}
                  alt={expert?.name ?? ''}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-bold text-navy mb-1">{expert?.name}</h4>
                <p className="text-sm text-[var(--c-text-2)] mb-4">{expert?.role}</p>
                
                <div className="relative pl-6 border-l-4 border-primary/20">
                  <Quote className="absolute -left-1 top-0 w-5 h-5 text-ocean" />
                  <p className="text-sm text-[var(--c-text-2)] italic leading-relaxed">
                    {expert?.quote}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
