'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 md:py-[100px] lg:py-[120px]" style={{ background: 'var(--c-bg)' }}>
      <div className="max-w-container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="type-h2 text-navy mb-4">
            О нас
          </h2>
          <p className="text-lg text-navy/70 max-w-2xl mx-auto">
            Мы создаём незабываемые путешествия по Сахалину и Курильским островам
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/team-photo.webp"
                alt="Команда SakhTravel"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-navy">
              SakhTravel — ваш проводник на краю земли
            </h3>
            <p className="text-navy/80 leading-relaxed">
              С 2010 года мы помогаем путешественникам открывать для себя уникальную природу 
              Сахалина и Курильских островов. Наша миссия — показать красоту дальневосточных 
              островов через призму комфорта, безопасности и внимания к деталям.
            </p>
            <p className="text-navy/80 leading-relaxed">
              Каждый тур создаётся с учётом ваших интересов и пожеланий. Мы работаем только 
              с проверенными партнёрами и гарантируем качество всех услуг.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="px-6 py-3 rounded-full bg-primary/10 text-ocean font-semibold">
                РТО 022173
              </div>
              <div className="px-6 py-3 rounded-full bg-green-50 text-green-700 font-semibold">
                Лицензия туроператора
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
