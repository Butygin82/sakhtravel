'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check, X, CheckCircle, XCircle, Calendar, Users, MapPin,
  ChevronDown, Star, Quote, Plane, Shield, Phone, MessageCircle,
  Heart, Utensils, Car, CloudRain, UserCheck
} from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Breadcrumbs from '@/components/breadcrumbs';

// ============ ДАННЫЕ ============
const familyTours = [
  {
    id: 'family-1',
    title: 'Первое знакомство с островом',
    subtitle: 'Идеальный старт для семей с детьми',
    duration: '5 дней / 4 ночи',
    groupSize: 'до 8 человек',
    location: 'Южный Сахалин',
    ageRecommendation: 'Дети от 6 лет',
    minAge: 6,
    highlights: [
      'Мыс Великан с детской тропой',
      'Грязевой вулкан (безопасный)',
      'Морская прогулка к сивучам'
    ],
    price: 75000,
    image: '/family-tours/tour-family-intro.webp'
  },
  {
    id: 'family-2',
    title: 'Киты и косатки: морское сафари',
    subtitle: 'Незабываемая встреча с гигантами',
    duration: '4 дня / 3 ночи',
    groupSize: 'до 6 человек',
    location: 'Охотское побережье',
    ageRecommendation: 'Дети от 8 лет',
    minAge: 8,
    highlights: [
      'Наблюдение за китами с катера',
      'Колония сивучей на острове Тюлений',
      'Мастер-класс по морской биологии'
    ],
    price: 95000,
    image: '/family-tours/tour-family-whales.webp'
  },
  {
    id: 'family-3',
    title: 'Юный натуралист',
    subtitle: 'Познавательное приключение для любознательных',
    duration: '6 дней / 5 ночей',
    groupSize: 'до 10 человек',
    location: 'Сахалин + Монерон',
    ageRecommendation: 'Дети от 7 лет',
    minAge: 7,
    highlights: [
      'Дневник исследователя для каждого ребёнка',
      'Остров Монерон — морской заповедник',
      'Изучение приливной зоны с биологом'
    ],
    price: 115000,
    image: '/family-tours/tour-family-naturalist.webp'
  },
  {
    id: 'family-4',
    title: 'Вулканы Курил для всей семьи',
    subtitle: 'Безопасный маршрут к кратеру',
    duration: '7 дней / 6 ночей',
    groupSize: 'до 8 человек',
    location: 'Итуруп',
    ageRecommendation: 'Дети от 10 лет',
    minAge: 10,
    highlights: [
      'Восхождение на вулкан Баранского (лёгкий маршрут)',
      'Горячие источники в кальдере',
      'Белые скалы и Чёртов мост'
    ],
    price: 145000,
    image: '/family-tours/tour-family-volcano.webp'
  },
  {
    id: 'family-5',
    title: 'Зимняя сказка Сахалина',
    subtitle: 'Снег, лыжи и северное сияние',
    duration: '5 дней / 4 ночи',
    groupSize: 'до 10 человек',
    location: 'Южный Сахалин',
    ageRecommendation: 'Дети от 6 лет',
    minAge: 6,
    highlights: [
      'Горнолыжный курорт «Горный воздух»',
      'Подлёдная рыбалка на озере',
      'Поиск северного сияния (февраль-март)'
    ],
    price: 85000,
    image: '/family-tours/tour-family-winter.webp'
  },
  {
    id: 'family-6',
    title: 'Большое семейное путешествие',
    subtitle: 'Полное погружение в природу островов',
    duration: '10 дней / 9 ночей',
    groupSize: 'до 6 человек',
    location: 'Сахалин + Кунашир',
    ageRecommendation: 'Дети от 8 лет',
    minAge: 8,
    highlights: [
      'Два острова за одно путешествие',
      'Мыс Столбчатый — природное чудо',
      'Термальные источники на Кунашире'
    ],
    price: 195000,
    image: '/family-tours/tour-family-grand.webp'
  }
];

// Фильтры по возрасту ребёнка
const ageFilters = [
  { id: 'all', label: 'Все возрасты', maxChildAge: null },
  { id: '3-5', label: '3–5 лет', maxChildAge: 5 },
  { id: '6-8', label: '6–8 лет', maxChildAge: 8 },
  { id: '9-10', label: '9–10 лет', maxChildAge: 10 },
  { id: '10+', label: '10+ лет', maxChildAge: 99 }
];

// Типичный день в семейном туре
const typicalDay = [
  { time: '08:00', activity: 'Подъём, утренние процедуры' },
  { time: '09:00', activity: 'Завтрак в отеле' },
  { time: '10:00', activity: 'Выезд на маршрут' },
  { time: '12:30', activity: 'Обед (кафе или пикник на природе)' },
  { time: '14:00', activity: 'Продолжение программы' },
  { time: '17:00', activity: 'Возвращение / свободное время' },
  { time: '19:00', activity: 'Ужин' },
  { time: '21:00', activity: 'Отбой для детей' }
];

const familyExperts = [
  {
    name: 'Елена Морозова',
    role: 'Специалист по семейным турам',
    experience: '8 лет опыта с детьми',
    quote: 'Дети — лучшие исследователи. Они замечают то, мимо чего проходят взрослые',
    image: '/family-tours/expert-elena.webp'
  },
  {
    name: 'Дмитрий Волков',
    role: 'Гид-натуралист',
    experience: 'Биолог, 12 лет на островах',
    quote: 'Когда ребёнок впервые видит кита — это момент, который меняет мировоззрение',
    image: '/family-tours/expert-dmitry.webp'
  }
];

const familyTestimonials = [
  {
    name: 'Семья Ивановых',
    location: 'Москва',
    children: 'дети 8 и 12 лет',
    text: 'Дети до сих пор рассказывают друзьям про китов. Это было лучшее семейное путешествие в нашей жизни.',
    tour: 'Киты и косатки',
    rating: 5,
    image: '/reviews/family1.png'
  },
  {
    name: 'Алексей и Мария',
    location: 'Санкт-Петербург',
    children: 'сын 10 лет',
    text: 'Сын вернулся с дневником, полным рисунков и заметок. Теперь хочет стать биологом.',
    tour: 'Юный натуралист',
    rating: 5,
    image: '/reviews/family2.png'
  },
  {
    name: 'Семья Петровых',
    location: 'Владивосток',
    children: 'дочь 7 лет',
    text: 'Переживали, справится ли дочь с походами. Зря! Она обогнала нас на всех маршрутах.',
    tour: 'Первое знакомство',
    rating: 5,
    image: '/reviews/family3.png'
  }
];

const familyFAQs = [
  {
    question: 'С какого возраста можно брать детей?',
    answer: 'Большинство наших семейных туров рассчитаны на детей от 6 лет. Для туров с восхождениями на вулканы рекомендуемый возраст — от 10 лет. Если у вас дети младше 6 лет, свяжитесь с нами — мы поможем подобрать подходящий маршрут.'
  },
  {
    question: 'Насколько физически сложные маршруты?',
    answer: 'Семейные туры включают пешие прогулки от 3 до 7 км в день по несложной местности. Темп движения адаптируется под самого младшего участника. Всегда есть возможность отдохнуть или сократить маршрут.'
  },
  {
    question: 'Что если погода испортится?',
    answer: 'На Сахалине погода переменчива — это часть приключения! У нас всегда есть план Б: крытые активности, музеи, мастер-классы. Безопасность — приоритет, поэтому при штормовом предупреждении морские прогулки переносятся.'
  },
  {
    question: 'Какие отели вы используете?',
    answer: 'Мы выбираем семейные номера в отелях 3-4* с хорошими отзывами. Критерии: чистота, безопасность, возможность разместиться семьёй в одном номере или смежных номерах. На Курилах размещение в гостевых домах с домашней атмосферой.'
  },
  {
    question: 'Есть ли скидки для детей?',
    answer: 'Да, дети до 12 лет получают скидку 15% от стоимости тура. Дети до 7 лет, если не занимают отдельное место в транспорте — скидка 25%. Точную стоимость рассчитаем после уточнения состава группы.'
  },
  {
    question: 'Можно ли поехать индивидуально, только нашей семьёй?',
    answer: 'Да, мы организуем индивидуальные семейные туры на любые даты. Стоимость рассчитывается отдельно и зависит от размера группы и программы. Обычно индивидуальный тур для семьи из 4 человек обходится на 30-40% дороже группового.'
  },
  {
    question: 'Что взять с собой?',
    answer: 'После бронирования вы получите подробный список вещей. Основное: удобная обувь для ходьбы, непромокаемая куртка, тёплые слои (даже летом на островах прохладно). Для детей — любимая игрушка или книга на вечер.'
  },
  {
    question: 'Как забронировать тур?',
    answer: 'Оставьте заявку на сайте или напишите нам в WhatsApp. Мы свяжемся, ответим на вопросы и поможем выбрать оптимальный тур. Бронирование фиксируется предоплатой 30%. Остаток — за 14 дней до начала тура.'
  }
];

const fitItems = [
  'Путешествуете с детьми от 6 лет',
  'Хотите совместить отдых и познание',
  'Готовы к лёгкой активности (пешие прогулки 3-5 км)',
  'Цените безопасность и комфорт',
  'Хотите новых впечатлений для всей семьи'
];

const notFitItems = [
  'Дети младше 6 лет',
  'Ищете детский лагерь без родителей',
  'Нужен экстремальный хайкинг',
  'Предпочитаете полную автономность',
  'Планируете пляжный отдых'
];

const includedItems = [
  'Проживание в отелях 3-4*',
  'Трансферы по маршруту',
  'Питание по программе',
  'Услуги гида с опытом работы с детьми',
  'Детские развлекательные материалы',
  'Входные билеты в заповедники',
  'Аптечка первой помощи'
];

const notIncludedItems = [
  'Авиабилеты до Южно-Сахалинска',
  'Личные расходы, сувениры',
  'Медицинская страховка'
];

const safetyItems = [
  {
    icon: Heart,
    title: 'Медицинская готовность',
    description: 'Расширенная аптечка с детскими препаратами. Спутниковая связь для экстренной эвакуации. Координаты ближайших медпунктов на каждом маршруте'
  },
  {
    icon: Shield,
    title: 'Страхование',
    description: 'Каждый участник застрахован на 500 000 ₽. Покрытие включает эвакуацию вертолётом и детские травмы'
  },
  {
    icon: UserCheck,
    title: 'Опытные гиды',
    description: 'Все гиды прошли курсы первой помощи и работы с детьми. Сертификаты МЧС. Стаж от 5 лет'
  },
  {
    icon: Utensils,
    title: 'Безопасное питание',
    description: 'Учитываем аллергии и пищевые ограничения. Детское меню. Проверенные поставщики продуктов'
  },
  {
    icon: Car,
    title: 'Надёжный транспорт',
    description: 'Детские кресла по возрасту. Техосмотр перед каждым выездом. Опытные водители с категорией D'
  },
  {
    icon: CloudRain,
    title: 'План Б',
    description: 'При ухудшении погоды — безопасные альтернативы. Никаких рисков ради программы'
  }
];

// ============ КОМПОНЕНТЫ ============

function HeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/family-tours/family-hero-poster.webp"
      >
        <source src="/hero-video/sakhalin.mp4" type="video/mp4" />
      </video>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-5">
        {/* Breadcrumbs */}
        <nav className="text-white/60 text-sm mb-6">
          <Link href="/" className="hover:text-white transition-colors">Главная</Link>
          <span className="mx-2">/</span>
          <span className="hover:text-white transition-colors">Форматы</span>
          <span className="mx-2">/</span>
          <span className="text-white">Семейные туры</span>
        </nav>
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-sm border border-white/20 mb-6"
        >
          <span className="text-sm text-white/90">Путешествия для всей семьи</span>
        </motion.div>
        
        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hero-h1-premium text-white mb-6"
        >
          Семейные путешествия, которые становятся<br />воспоминаниями на всю жизнь
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-white/90 max-w-2xl mx-auto mb-8"
        >
          Приключения для семей с детьми 3-12 лет — где каждая деталь продумана для вашего комфорта и развития ребенка
        </motion.p>
        
        {/* Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-8 text-white/80 mb-8"
        >
          <div>
            <div className="text-2xl font-bold text-white">15 лет</div>
            <div className="text-sm">опыта с детьми</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">5.0</div>
            <div className="text-sm">рейтинг Яндекс</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">4-10</div>
            <div className="text-sm">человек в группе</div>
          </div>
        </motion.div>
        
        {/* CTA Button */}
        <motion.a
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          href="#catalog"
          className="inline-flex items-center justify-center bg-[#30495E] hover:bg-[#243a4a] text-white px-8 py-4 rounded-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        >
          Выбрать тур
        </motion.a>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Gold accent */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Семейные путешествия
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          
          {/* Heading */}
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold mb-2">
            «Первое путешествие, которое ребёнок запомнит навсегда»
          </h2>
          <p className="text-[#687280] text-xl md:text-2xl mb-8">
            И которое вы проживёте вместе
          </p>
          
          {/* Main text */}
          <div className="text-[#687280] text-base md:text-lg leading-relaxed">
            <p>
              Первая касатка, которая проплывает в 20 метрах от катера. Первый морской котик, греющийся на камнях. Первый гребешок, добытый своими руками. Первое звёздное небо без городского света. Каждое «первое» — в безопасности и комфорте. Воспоминания на всю жизнь.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TypicalDaySection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Распорядок
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Типичный день в туре
          </h2>
          <p className="text-[#687280] mt-3 max-w-xl mx-auto">
            Комфортный ритм с учётом потребностей детей — без спешки и перегрузок
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto"
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[52px] top-0 bottom-0 w-px bg-[#30495E]/20" />
            
            {typicalDay.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 py-3 relative">
                <span className="text-sm font-mono text-[#B89968] w-12 text-right font-medium">
                  {item.time}
                </span>
                <div className="w-2.5 h-2.5 bg-[#30495E] rounded-full relative z-10 ring-4 ring-white" />
                <span className="text-[#21272A]">{item.activity}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FitCheckSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Самодиагностика
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Кому подойдёт формат
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Fit */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-sm border border-[#E5E7EB]"
          >
            <h3 className="flex items-center gap-2 text-[#3D6B5C] font-serif text-xl font-semibold mb-6">
              <CheckCircle className="w-6 h-6" />
              Вам подойдёт
            </h3>
            <ul className="space-y-4">
              {fitItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#21272A]">
                  <Check className="w-5 h-5 text-[#3D6B5C] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Not Fit */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-sm border border-[#E5E7EB]"
          >
            <h3 className="flex items-center gap-2 text-[#8B4A4A] font-serif text-xl font-semibold mb-6">
              <XCircle className="w-6 h-6" />
              Лучше выбрать другой формат
            </h3>
            <ul className="space-y-4">
              {notFitItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#687280]">
                  <X className="w-5 h-5 text-[#8B4A4A] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExpertsSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Ваши проводники
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Гиды с опытом работы с детьми
          </h2>
        </motion.div>
        
        {/* Expert cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {familyExperts.map((expert, index) => (
            <motion.div
              key={expert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#FDFBF9] p-6 rounded-sm border border-[#E5E7EB]"
            >
              {/* Photo */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-5 rounded-full overflow-hidden border-2 border-[#B89968]/20">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Name */}
              <h3 className="text-center text-[#30495E] font-serif text-xl font-semibold">
                {expert.name}
              </h3>
              <p className="text-center text-[#687280] text-sm mb-4">
                {expert.role} • {expert.experience}
              </p>
              
              {/* Quote */}
              <blockquote className="text-[#21272A] text-sm italic text-center">
                «{expert.quote}»
              </blockquote>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Карточка тура (сетка)
function TourCard({ tour, index }: { tour: typeof familyTours[0]; index: number }) {
  // Определяем ссылку для тура
  const getTourLink = (tourId: string) => {
    if (tourId === 'family-1') return '/tours/pervoe-znakomstvo';
    return '#lead'; // Остальные туры ведут на форму заявки
  };

  const tourLink = getTourLink(tour.id);
  const isDetailedPage = tour.id === 'family-1';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="tour-card group flex flex-col h-full"
    >
      {/* Image - вертикальный aspect ratio */}
      <Link href={tourLink} className="relative aspect-[4/3] overflow-hidden block">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Age Badge */}
        <div className="absolute top-3 left-3 bg-[#3D6B5C] text-white px-2.5 py-1 rounded-sm text-xs font-medium shadow-md">
          {tour.ageRecommendation}
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>
      
      {/* Content */}
      <div className="flex-1 p-5 flex flex-col">
        {/* Title с золотым акцентом */}
        <Link href={tourLink}>
          <h3 className="text-[#30495E] font-serif text-lg font-semibold leading-snug mb-1 hover:text-[#B89968] transition-colors">
            {tour.title}
          </h3>
        </Link>
        <div className="w-8 h-0.5 bg-[#B89968] mb-2" />
        <p className="text-[#687280] text-sm mb-3 line-clamp-2">
          {tour.subtitle}
        </p>
        
        {/* Meta - компактная строка */}
        <div className="flex flex-wrap gap-3 text-xs text-[#687280] mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-[#B89968]" />
            {tour.duration}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#B89968]" />
            {tour.location}
          </span>
        </div>
        
        {/* Highlights - 2 пункта */}
        <ul className="space-y-1 mb-auto text-xs">
          {tour.highlights.slice(0, 2).map((highlight, idx) => (
            <li key={idx} className="flex items-start gap-1.5 text-[#21272A]">
              <Check className="w-3 h-3 text-[#3D6B5C] mt-0.5 flex-shrink-0" />
              <span className="line-clamp-1">{highlight}</span>
            </li>
          ))}
        </ul>
        
        {/* Footer - цена и кнопка */}
        <div className="pt-4 mt-4 border-t border-[#E5E7EB]">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px flex-1 bg-[#E5E7EB]" />
            <div className="flex items-baseline gap-1">
              <span className="text-[#30495E] font-bold text-lg">
                {tour.price.toLocaleString('ru-RU')}
              </span>
              <span className="text-[#B89968] font-semibold text-sm">₽</span>
              <span className="text-[#687280] text-xs">/ чел.</span>
            </div>
            <div className="h-px flex-1 bg-[#E5E7EB]" />
          </div>
          <Link 
            href={tourLink}
            className="w-full py-2.5 text-xs font-medium bg-[#30495E] text-white rounded-sm hover:bg-[#243a4a] shadow-sm hover:shadow-md transition-all duration-300 block text-center"
          >
            {isDetailedPage ? 'Смотреть программу' : 'Подробнее'}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function CatalogSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Фильтрация туров: показываем туры, где minAge <= maxChildAge выбранного фильтра
  const filteredTours = familyTours.filter(tour => {
    const filter = ageFilters.find(f => f.id === activeFilter);
    if (!filter || filter.maxChildAge === null) return true;
    return tour.minAge <= filter.maxChildAge;
  });

  return (
    <section id="catalog" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Семейные маршруты
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Выберите своё приключение
          </h2>
        </motion.div>
        
        {/* Age Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-10"
        >
          <p className="text-center text-[#687280] text-sm mb-4">Возраст вашего ребёнка:</p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {ageFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 md:px-5 md:py-2.5 rounded-sm text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-[#30495E] text-white shadow-md'
                    : 'bg-white text-[#30495E] border border-[#E5E7EB] hover:border-[#30495E]/30 hover:bg-[#30495E]/5'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>
        
        {/* Tour cards - grid */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredTours.map((tour, index) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  layout
                >
                  <TourCard tour={tour} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 bg-white rounded-sm border border-[#E5E7EB]"
          >
            <div className="text-5xl mb-4">👶</div>
            <h3 className="text-xl font-semibold text-[#30495E] mb-2">
              Для детей 3–5 лет у нас пока нет готовых туров
            </h3>
            <p className="text-[#687280] mb-6 max-w-md mx-auto">
              Но мы можем составить индивидуальную программу с учётом возраста вашего малыша
            </p>
            <a
              href="#custom-form"
              className="inline-flex items-center justify-center bg-[#30495E] hover:bg-[#243a4a] text-white px-6 py-3 rounded-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Составить индивидуальный тур
            </a>
          </motion.div>
        )}
        
        {/* Results count */}
        {filteredTours.length > 0 && activeFilter !== 'all' && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-[#687280] text-sm mt-6"
          >
            Найдено туров: {filteredTours.length} из {familyTours.length}
          </motion.p>
        )}
      </div>
    </section>
  );
}

function CustomFormSection() {
  return (
    <section id="custom-form" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[800px] mx-auto px-5 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Gold accent */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Индивидуальный подход
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-2xl md:text-3xl font-semibold mb-4">
            Не нашли подходящий тур?
          </h2>
          <p className="text-[#687280] mb-8">
            Расскажите о вашей семье и пожеланиях — мы составим индивидуальную программу
          </p>
          
          {/* Mini Form */}
          <div className="bg-[#FDFBF9] p-6 md:p-8 rounded-sm border border-[#E5E7EB]">
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full px-4 py-3 rounded-sm border border-[#E5E7EB] bg-white focus:outline-none focus:ring-2 focus:ring-[#30495E]/20 focus:border-[#30495E]"
              />
              <input
                type="tel"
                placeholder="Телефон или WhatsApp"
                className="w-full px-4 py-3 rounded-sm border border-[#E5E7EB] bg-white focus:outline-none focus:ring-2 focus:ring-[#30495E]/20 focus:border-[#30495E]"
              />
            </div>
            <textarea
              placeholder="Возраст детей, пожелания по датам и активностям..."
              rows={3}
              className="w-full px-4 py-3 rounded-sm border border-[#E5E7EB] bg-white mb-4 focus:outline-none focus:ring-2 focus:ring-[#30495E]/20 focus:border-[#30495E] resize-none"
            />
            <button className="w-full md:w-auto bg-[#30495E] hover:bg-[#243a4a] text-white px-8 py-4 rounded-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
              Получить предложение
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Отзывы
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Что говорят семьи
          </h2>
        </motion.div>
        
        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {familyTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-sm border border-[#E5E7EB]"
            >
              {/* Header with photo and stars */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover rounded-full"
                  />
                  <div className="absolute inset-0 rounded-full ring-2 ring-[#B89968]/30" />
                </div>
                <div>
                  <p className="font-medium text-[#30495E]">{testimonial.name}</p>
                  <p className="text-sm text-[#687280]">{testimonial.location}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Quote */}
              <blockquote className="text-[#21272A] mb-4 italic">
                «{testimonial.text}»
              </blockquote>
              
              {/* Footer */}
              <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                <p className="text-sm text-[#687280]">{testimonial.children}</p>
                <p className="text-xs text-[#B89968]">Тур: {testimonial.tour}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IncludedSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Стоимость
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Что включено
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Included */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#FDFBF9] p-8 rounded-sm border border-[#E5E7EB]"
          >
            <h3 className="flex items-center gap-2 text-[#3D6B5C] font-serif text-xl font-semibold mb-6">
              <CheckCircle className="w-6 h-6" />
              Включено
            </h3>
            <ul className="space-y-3">
              {includedItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#21272A]">
                  <Check className="w-5 h-5 text-[#3D6B5C] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Not included */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#FDFBF9] p-8 rounded-sm border border-[#E5E7EB]"
          >
            <h3 className="flex items-center gap-2 text-[#8B4A4A] font-serif text-xl font-semibold mb-6">
              <XCircle className="w-6 h-6" />
              Не включено
            </h3>
            <ul className="space-y-3">
              {notIncludedItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#687280]">
                  <X className="w-5 h-5 text-[#8B4A4A] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            
            {/* Note */}
            <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
              <div className="flex items-center gap-2 text-sm text-[#30495E]">
                <Plane className="w-4 h-4 text-[#B89968]" />
                <span>Помощь с авиабилетами — бесплатно</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SafetySection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Безопасность
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold mb-3">
            Ваше спокойствие — наш приоритет
          </h2>
          <p className="text-[#687280] text-lg max-w-2xl mx-auto">
            Продуманная система безопасности для семей с детьми
          </p>
        </motion.div>
        
        {/* Safety cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {safetyItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white p-6 rounded-sm border border-[#E5E7EB] hover:border-[#3D6B5C]/30 hover:shadow-md transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-[#3D6B5C]/10 rounded-sm flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-[#3D6B5C]" />
                </div>
                
                {/* Title */}
                <h3 className="text-[#30495E] font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="text-[#687280] text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  
  // Закрытие при клике вне FAQ
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (faqRef.current && !faqRef.current.contains(event.target as Node)) {
        setOpenIndex(null);
      }
    }
    
    if (openIndex !== null) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openIndex]);
  
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
            <span className="text-[#B89968] text-xs font-medium tracking-[0.2em] uppercase">
              Вопросы
            </span>
            <div className="h-px w-8 md:w-12 bg-[#B89968]/40" />
          </div>
          <h2 className="text-[#1A1F24] font-serif text-3xl md:text-4xl font-semibold">
            Частые вопросы
          </h2>
        </motion.div>
        
        {/* FAQ items */}
        <div ref={faqRef} className="max-w-3xl mx-auto space-y-4">
          {familyFAQs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div
                className={`border rounded-sm overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? 'border-[#B89968] shadow-md'
                    : 'border-[#E5E7EB] hover:border-[#CBD5E1]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-[var(--c-navy)] text-base md:text-lg pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--c-text-2)] flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 pt-0">
                        <div className="border-t border-[#E5E7EB] pt-4">
                          <p className="text-[var(--c-text-2)] text-sm md:text-base leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section className="relative py-16 md:py-20 lg:py-24 bg-[#30495E] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-white/5 blur-3xl" />
      </div>
      
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-6 text-center">
        {/* Gold accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-12 bg-[#B89968]/60" />
          <span className="text-[#B89968] text-xs font-medium tracking-[0.25em] uppercase">
            Начните планировать
          </span>
          <div className="h-px w-12 bg-[#B89968]/60" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white font-serif text-3xl md:text-4xl font-semibold mb-4"
        >
          Готовы подарить детям незабываемое приключение?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/80 max-w-2xl mx-auto mb-8"
        >
          Оставьте заявку — мы свяжемся в удобное время и поможем выбрать идеальный тур для вашей семьи
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#lead"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#30495E] hover:bg-white/90 px-8 py-4 text-lg font-medium rounded-sm transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Получить консультацию
          </a>
          <a
            href="tel:+79241234567"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg rounded-sm transition-colors"
          >
            <Phone className="w-5 h-5" />
            +7 924 123-45-67
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ============ MAIN PAGE ============
export default function FamilyToursPage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <IntroSection />
        <TypicalDaySection />
        <CatalogSection />
        <IncludedSection />
        <SafetySection />
        <FitCheckSection />
        <ExpertsSection />
        <TestimonialsSection />
        <FAQSection />
        <CustomFormSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
