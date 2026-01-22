'use client'

import Header from '@/components/header'
import HeroSegments from '@/components/hero-segments'

import Quiz from '@/components/quiz'
import PopularTours from '@/components/popular-tours'
import ComfortFAQ from '@/components/comfort-faq'
import WhyUs from '@/components/why-us'
import Impressions from '@/components/impressions'
import TravelCollections from '@/components/travel-collections'
import HowWeWork from '@/components/how-we-work'
import Reviews from '@/components/reviews'
import GuideForm from '@/components/guide-form'
import Footer from '@/components/footer'
import FAQ from '@/components/faq'
import Partners from '@/components/partners'
import AboutTeam from '@/components/about-team'

import StickyCTAMobile from '@/components/sticky-cta-mobile'
import GuaranteesSection from '@/components/guarantees-section'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      {/* 1. Херо блок */}
      <HeroSegments />
      {/* 2. Value Proposition */}
      <WhyUs />
      {/* 3. Популярные впечатления */}
      <Impressions />
      {/* 4. Хиты сезона */}
      <PopularTours />
      {/* 5. Коллекции путешествий */}
      <TravelCollections />
      {/* 6. Подберём маршрут */}
      <Quiz />
      {/* 7. Отзывы */}
      <Reviews />
      {/* 8. Комфорт и гарантии (объединённый блок) */}
      <ComfortFAQ />
      {/* 9. Гарантии вашего спокойствия */}
      <GuaranteesSection />
      {/* 10. Как мы собираем путешествие */}
      <HowWeWork />
      {/* 11. О нас + Команда */}
      <AboutTeam />
      {/* 12. Партнёры */}
      <Partners />
      {/* 13. FAQ */}
      <FAQ />
      {/* 14. Финальный CTA */}
      <GuideForm />
      <Footer />
      {/* Sticky CTA для мобильных */}
      <StickyCTAMobile />
    </div>
  )
}
