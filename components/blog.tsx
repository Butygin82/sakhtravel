'use client'

import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Clock } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'Лучшее время для посещения Курильских островов',
    excerpt: 'Разбираемся, когда лучше всего планировать путешествие на Курилы и что учесть при выборе дат.',
    image: '/blog/kuril-seasons.webp',
    date: '15 декабря 2025',
    readTime: '5 мин',
    category: 'Советы туристам',
  },
  {
    id: 2,
    title: 'Топ-5 мест для фотографий на Сахалине',
    excerpt: 'Самые живописные локации острова, которые обязательно нужно запечатлеть.',
    image: '/blog/photography-spots.webp',
    date: '10 декабря 2025',
    readTime: '7 мин',
    category: 'Фотогид',
  },
  {
    id: 3,
    title: 'Что попробовать на Сахалине: гастрономический гид',
    excerpt: 'Дальневосточная кухня, морепродукты и локальные деликатесы — всё, что нужно знать.',
    image: '/blog/gastronomy.webp',
    date: '5 декабря 2025',
    readTime: '6 мин',
    category: 'Гастрономия',
  },
]

export default function Blog() {
  return (
    <section id="blog" className="py-24 md:py-[100px] lg:py-[120px]" style={{ background: 'var(--c-surface)' }}>
      <div className="max-w-container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="type-h2 text-navy mb-4">
            Блог
          </h2>
          <p className="text-lg text-navy/70 max-w-2xl mx-auto">
            Полезные статьи и советы для путешествий по Сахалину и Курилам
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded overflow-hidden shadow-sm hover:shadow-md border border-[#E5E7EB] hover:border-[#CBD5E1] transition-all duration-300 group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-navy/60 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-ocean transition-colors">
                  {post.title}
                </h3>

                <p className="text-navy/70 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <Link
                  href="#blog"
                  className="inline-flex items-center gap-2 text-ocean font-semibold text-sm hover:gap-3 transition-all"
                >
                  Читать далее
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="#blog"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-sm bg-[#30495E] hover:bg-[#456175] text-white font-medium tracking-wide shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            Все статьи блога
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
