// Image optimization: hero 1.3MB -> 57KB
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Clock, Users, Mountain, MapPin, ChevronDown,
  Check, X, Star, Phone, MessageCircle, Download, Shield, Plane,
  Utensils, Camera, Heart, Anchor, ThermometerSun, Fish, Sun,
  Compass, AlertTriangle, Stethoscope, Radio, Hotel, Coffee,
  Sunrise, Moon, FileText, Quote, ChevronRight, Baby, Home,
  Backpack, Shirt, Glasses, Droplets, Images, Sparkles, Info,
  Footprints, Car, Bath, Crown, Building2, UserPlus, Plus, Zap,
  Wifi, Wind, Tv, UtensilsCrossed, ExternalLink, Waves, CloudRain, CloudSun,
  Cloud, TreePine, ShieldCheck, Award, RotateCcw, Share2, Copy, Mail
} from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import TourProgressIndicator from '@/components/tour-progress-indicator';

// ===== DESIGN SYSTEM HELPERS =====

// Difficulty Scale Component - Visual indicator with dots
function DifficultyScale({ 
  level, 
  maxLevel = 5, 
  showLabel = true,
  size = 'md',
  className = ''
}: { 
  level: number; 
  maxLevel?: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const labels: Record<number, string> = {
    1: 'лёгкая',
    2: 'умеренная',
    3: 'средняя',
    4: 'сложная',
    5: 'экстремальная'
  };
  
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3'
  };
  
  const gapClasses = {
    sm: 'gap-1',
    md: 'gap-1.5',
    lg: 'gap-2'
  };
  
  const textClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  
  return (
    <div className={`flex items-center ${gapClasses[size]} ${className}`}>
      {/* Dots */}
      <div className={`flex items-center ${gapClasses[size]}`}>
        {Array.from({ length: maxLevel }).map((_, i) => (
          <div
            key={i}
            className={`${sizeClasses[size]} rounded-full transition-colors ${
              i < level
                ? 'bg-[var(--c-warning)]'
                : 'bg-stone-300'
            }`}
          />
        ))}
      </div>
      
      {/* Label */}
      {showLabel && (
        <span className={`${textClasses[size]} text-[var(--c-text-2)] ml-1`}>
          ({level}/{maxLevel}) — {labels[level] || 'н/д'}
        </span>
      )}
    </div>
  );
}

function SectionHeader({ label, title, subtitle, light = false }: { 
  label: string; 
  title: string; 
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-12 md:mb-16"
    >
      {/* Golden accent */}
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className={`h-px w-8 md:w-12 ${light ? 'bg-[#B89968]/60' : 'bg-[#B89968]/40'}`} />
        <span className={`text-xs font-medium tracking-[0.2em] uppercase ${light ? 'text-[#D4AF37]' : 'text-[#B89968]'}`}>
          {label}
        </span>
        <div className={`h-px w-8 md:w-12 ${light ? 'bg-[#B89968]/60' : 'bg-[#B89968]/40'}`} />
      </div>
      
      {/* Heading */}
      <h2 className={`font-heading text-[clamp(28px,4vw,40px)] font-semibold leading-tight tracking-tight mb-4 ${
        light ? 'text-white' : 'text-[var(--c-navy)]'
      }`}>
        {title}
      </h2>
      
      {/* Subtitle */}
      {subtitle && (
        <p className={`max-w-2xl mx-auto text-base md:text-lg ${
          light ? 'text-white/70' : 'text-[var(--c-text-2)]'
        }`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// ===== DATA =====
const tourData = {
  title: 'Первое знакомство с Сахалином',
  subtitle: 'Идеальное семейное путешествие к краю России',
  price: 75000,
  duration: '5 дней / 4 ночи',
  dates: 'Июнь — Сентябрь',
  groupSize: 'до 8 человек',
  difficulty: 2,
  startLocation: 'Южно-Сахалинск',
  accommodation: 'Комфортные отели + гостевые дома'
};

const highlights = [
  { icon: Anchor, text: 'Морская прогулка к сивучам и тюленям' },
  { icon: Mountain, text: 'Грязевой вулкан — безопасное чудо природы' },
  { icon: Camera, text: 'Мыс Великан — фотогеничные скалы' },
  { icon: Fish, text: 'Дегустация свежайших морепродуктов' },
  { icon: ThermometerSun, text: 'Купание в термальных источниках' },
  { icon: Heart, text: 'Программа адаптирована для детей от 6 лет' }
];

const quickFacts = [
  { icon: Calendar, label: 'Даты', value: 'Июнь — Сентябрь' },
  { icon: Clock, label: 'Длительность', value: '5 дней / 4 ночи' },
  { icon: Users, label: 'Группа', value: 'до 8 человек' },
  { icon: Mountain, label: 'Сложность', value: '2/5 (лёгкая)' },
  { icon: Hotel, label: 'Размещение', value: 'Отели + гостевые дома' },
  { icon: MapPin, label: 'Старт/Финиш', value: 'Южно-Сахалинск' }
];

const programDays = [
  {
    day: 1,
    title: 'Прибытие в Южно-Сахалинск',
    description: 'Мягкий старт путешествия: встреча, размещение и первое знакомство с островом. Никакой спешки — акклиматизация и настройка на отдых.',
    metrics: {
      distance: '3 км',
      travelTime: '1.5 ч',
      trailType: 'детская',
      difficulty: 1,
      facilities: ['туалеты', 'кафе', 'аптека'],
      terrain: 'асфальт, плитка'
    },
    activities: [
      { time: '12:00', icon: Plane, text: 'Встреча в аэропорту', detail: 'Гид с табличкой в зоне прилёта, помощь с багажом' },
      { time: '13:00', icon: Hotel, text: 'Трансфер в отель', detail: 'Комфортный микроавтобус, 25 мин до центра города' },
      { time: '14:00', icon: Utensils, text: 'Обед: знакомство с командой', detail: 'Ресторан при отеле, детское меню есть' },
      { time: '16:00', icon: Compass, text: 'Обзорная экскурсия по городу', detail: 'Пешая прогулка 2 км по центру, остановки каждые 20 мин' },
      { time: '19:00', icon: Utensils, text: 'Ужин с дегустацией', detail: 'Сахалинская кухня: краб, гребешок, икра' }
    ],
    meals: ['О', 'У'],
    overnight: 'Отель "Мега Палас" ★★★★'
  },
  {
    day: 2,
    title: 'Мыс Великан и побережье',
    description: 'Самый живописный день тура: гигантские скальные арки, морские гроты и колония нерп. Дети в восторге от «каменных великанов» — естественных скульптур природы.',
    metrics: {
      distance: '5 км',
      travelTime: '3 ч',
      trailType: 'умеренная',
      difficulty: 2,
      facilities: ['туалет на маршруте', 'пикник-зона'],
      terrain: 'грунт, камни, песок'
    },
    activities: [
      { time: '08:00', icon: Coffee, text: 'Завтрак в отеле', detail: 'Шведский стол, детское питание' },
      { time: '09:00', icon: Car, text: 'Выезд к мысу Великан', detail: 'Внедорожники Toyota, 2 ч по живописной дороге' },
      { time: '11:00', icon: Camera, text: 'Прогулка среди арок и гротов', detail: '3 км по тропе, подходит для детей от 6 лет' },
      { time: '13:00', icon: Utensils, text: 'Пикник на берегу океана', detail: 'Горячий обед от повара, термосы с чаем' },
      { time: '15:00', icon: Anchor, text: 'Лежбище нерп', detail: '30 мин наблюдения с безопасного расстояния, бинокли' },
      { time: '18:00', icon: Hotel, text: 'Возвращение в отель', detail: 'Свободный вечер, СПА доступен' }
    ],
    meals: ['З', 'О', 'У'],
    overnight: 'Отель "Мега Палас" ★★★★'
  },
  {
    day: 3,
    title: 'Грязевой вулкан и термальные источники',
    description: 'День релакса и научных открытий. Дети узнают, как «дышит» земля, а родители расслабятся в целебных термальных водах. Спокойный темп без спешки.',
    metrics: {
      distance: '4 км',
      travelTime: '2.5 ч',
      trailType: 'детская',
      difficulty: 1,
      facilities: ['туалеты', 'раздевалки', 'душевые'],
      terrain: 'деревянные настилы, грунт'
    },
    activities: [
      { time: '08:00', icon: Coffee, text: 'Завтрак', detail: 'В отеле, выезд без спешки' },
      { time: '09:30', icon: Mountain, text: 'Грязевой вулкан', detail: '1.5 ч езды, смотровая площадка с перилами' },
      { time: '11:00', icon: Camera, text: 'Прогулка у кратера', detail: 'Безопасная тропа с настилом, 1 км, булькающая грязь' },
      { time: '13:00', icon: Utensils, text: 'Обед', detail: 'Придорожное кафе, домашняя кухня, детские порции' },
      { time: '15:00', icon: Bath, text: 'Термальные источники', detail: 'Синегорск, 37°C, детский бассейн, шезлонги' },
      { time: '18:00', icon: Moon, text: 'Свободное время', detail: 'Прогулка по посёлку или отдых в номере' }
    ],
    meals: ['З', 'О'],
    overnight: 'Гостевой дом в Синегорске'
  },
  {
    day: 4,
    title: 'Морская прогулка к сивучам',
    description: 'Главное приключение тура — выход в море на катере к колонии сивучей. Дети увидят морских гигантов на расстоянии вытянутой руки. Яркие эмоции и фото на всю жизнь!',
    metrics: {
      distance: '2 км',
      travelTime: '4 ч (вкл. 2 ч на катере)',
      trailType: 'детская',
      difficulty: 1,
      facilities: ['туалет на катере', 'кафе в порту'],
      terrain: 'катер, причал, асфальт'
    },
    activities: [
      { time: '07:00', icon: Sunrise, text: 'Ранний выезд в Невельск', detail: '1.5 ч на микроавтобусе, перекус в дорогу' },
      { time: '09:00', icon: Anchor, text: 'Морская прогулка', detail: 'Катер на 12 чел., спасжилеты, тёплый салон' },
      { time: '11:00', icon: Camera, text: 'Наблюдение за сивучами', detail: '30 мин у лежбища, расстояние 15-20 м' },
      { time: '13:00', icon: Fish, text: 'Обед в порту', detail: 'Свежайшие морепродукты: креветки, гребешок, уха' },
      { time: '15:00', icon: Compass, text: 'Музей сивучей', detail: '1 ч, интерактивная экспозиция для детей' },
      { time: '18:00', icon: Hotel, text: 'Трансфер в Южно-Сахалинск', detail: 'Прибытие ~19:30, ужин в отеле' }
    ],
    meals: ['З', 'О', 'У'],
    overnight: 'Отель "Мега Палас" ★★★★'
  },
  {
    day: 5,
    title: 'Прощание с островом',
    description: 'Неспешное утро, последние впечатления и сувениры. Краеведческий музей с интерактивной экспозицией для детей — идеальное завершение путешествия.',
    metrics: {
      distance: '1 км',
      travelTime: '1 ч',
      trailType: 'детская',
      difficulty: 1,
      facilities: ['туалеты', 'магазины', 'аптека'],
      terrain: 'асфальт, помещения'
    },
    activities: [
      { time: '09:00', icon: Coffee, text: 'Неспешный завтрак', detail: 'Выезд из номеров до 11:00, багаж в авто' },
      { time: '10:00', icon: Compass, text: 'Краеведческий музей', detail: '1.5 ч, детская программа, сувенирный магазин' },
      { time: '12:00', icon: Utensils, text: 'Прощальный обед', detail: 'Ресторан в центре, памятные подарки от команды' },
      { time: '14:00', icon: Plane, text: 'Трансфер в аэропорт', detail: '25 мин, помощь с регистрацией' }
    ],
    meals: ['З', 'О'],
    overnight: null
  }
];

// Route map data with coordinates (SVG-based positioning)
const routePoints = [
  { day: 1, name: 'Южно-Сахалинск', description: 'Прибытие, обзорная экскурсия', x: 55, y: 35, isStart: true },
  { day: 2, name: 'Мыс Великан', description: 'Скальные арки, лежбище нерп', x: 70, y: 55 },
  { day: 3, name: 'Синегорск', description: 'Грязевой вулкан, термальные источники', x: 45, y: 45 },
  { day: 4, name: 'Невельск', description: 'Морская прогулка к сивучам', x: 30, y: 60 },
  { day: 5, name: 'Южно-Сахалинск', description: 'Музей, прощание', x: 55, y: 35, isEnd: true }
];

// Signature experiences - ключевые изюминки тура
const signatureExperiences = [
  { 
    icon: Anchor, 
    title: 'Морская прогулка к сивучам', 
    description: 'Встреча с морскими львами в их естественной среде',
    emoji: '🚤'
  },
  { 
    icon: Droplets, 
    title: 'Термальные источники', 
    description: 'Расслабление в горячих ключах после приключений',
    emoji: '♨️'
  },
  { 
    icon: Users, 
    title: 'Профессиональный семейный гид', 
    description: 'Опытный проводник, который найдёт подход к каждому',
    emoji: '👨‍🏫'
  }
];

// Остальные включения
const alsoIncluded = [
  'Все трансферы на комфортных внедорожниках',
  'Проживание по программе (4 ночи)',
  'Питание по программе (полный пансион)',
  'Входные билеты и разрешения',
  'Детские кресла и бустеры'
];

const notIncluded = [
  'Авиабилеты до Южно-Сахалинска',
  'Личные расходы и сувениры',
  'Алкогольные напитки',
  'Медицинская страховка (рекомендуем)',
  'Чаевые (по желанию)'
];

const upgradeOptions = [
  { icon: Building2, title: 'Улучшенный номер', price: '+ 8 000 ₽/ночь', description: 'Номер повышенной категории с видом на море' },
  { icon: UserPlus, title: 'Индивидуальный гид', price: '+ 25 000 ₽', description: 'Персональный гид только для вашей семьи' },
  { icon: Car, title: 'Личный автомобиль', price: '+ 15 000 ₽', description: 'Toyota Land Cruiser только для вас' },
  { icon: Plus, title: 'Доп. ночь в отеле', price: '+ 12 000 ₽', description: 'Продлите путешествие ещё на день' },
  { icon: Zap, title: 'VIP-трансфер', price: '+ 18 000 ₽', description: 'Встреча в аэропорту с табличкой, премиум авто' }
];

const childPricing = {
  discount: '15%',
  ageLimit: '12 лет',
  familyOffer: '4+',
  singleRoom: '+ 18 000 ₽'
};

// Hotel data for accommodation modals
const hotels: Record<string, {
  name: string;
  stars: number;
  description: string;
  highlights: string[];
  amenities: { icon: typeof Wifi; label: string }[];
  images: string[];
  location: string;
  website?: string;
}> = {
  'Отель "Мега Палас" ★★★★': {
    name: 'Мега Палас',
    stars: 4,
    description: 'Современный 4-звёздочный отель у подножия Сусунайских гор, рядом с городским парком и горнолыжным курортом «Горный воздух». 198 номеров в 9 категориях — от стандартов до президентских апартаментов с видом на озеро Верхнее. Открыт в 2006 году, сертифицирован в 2007.',
    highlights: [
      'У подножия гор, рядом с парком и ГЛК «Горный воздух»',
      'СПА-комплекс: сауны, джакузи, холодный бассейн',
      'Рестораны: «Гриль на небе», ASIA, японский Bam Boo',
      'Акция «Семейные выходные» — дети до 12 лет бесплатно',
      'Бесплатный трансфер до горнолыжных склонов'
    ],
    amenities: [
      { icon: Wifi, label: 'Бесплатный Wi-Fi' },
      { icon: UtensilsCrossed, label: 'Завтрак включён' },
      { icon: Wind, label: 'Климат-контроль' },
      { icon: Tv, label: 'Кабельное ТВ' },
      { icon: Car, label: 'Бесплатная парковка' },
      { icon: Bath, label: 'СПА и фитнес' }
    ],
    images: ['/hotels/mega-palace-1.webp', '/hotels/mega-palace-2.webp', '/hotels/mega-palace-3.webp'],
    location: 'ул. Детская, 4, Южно-Сахалинск',
    website: 'https://megapalacehotel.com'
  },
  'Гостевой дом в Синегорске': {
    name: 'Гостевой дом «Синегорье»',
    stars: 3,
    description: 'Уютный семейный гостевой дом в 5 минутах ходьбы от термальных источников. Домашняя атмосфера, вкусные завтраки от хозяйки и тишина горного посёлка.',
    highlights: [
      'Рядом с термальными источниками (5 мин пешком)',
      'Домашняя кухня с местными продуктами',
      'Тихий район с видом на горы',
      'Парковка на территории'
    ],
    amenities: [
      { icon: Wifi, label: 'Wi-Fi' },
      { icon: UtensilsCrossed, label: 'Домашний завтрак' },
      { icon: Car, label: 'Парковка' },
      { icon: Mountain, label: 'Вид на горы' }
    ],
    images: ['/gallery/volcano.webp', '/gallery/wildlife.webp'],
    location: 'п. Синегорск, ул. Горная, 8'
  }
};

// Transport data for vehicle modal
const transport = {
  name: 'Toyota Land Cruiser Prado',
  model: 'Land Cruiser Prado 150 / Land Cruiser 200',
  year: '2020–2024',
  description: 'Для экспедиций на Сахалине мы используем только современные полноприводные внедорожники Toyota — эталон надёжности и комфорта на бездорожье. Каждый автомобиль проходит ежегодное техническое обслуживание и оснащён всем необходимым для безопасных путешествий.',
  highlights: [
    'Не более 4 гостей в одной машине — личное пространство',
    'Кожаный салон, климат-контроль в каждом ряду',
    'USB-зарядки и Wi-Fi роутер',
    'Усиленная подвеска для бездорожья',
    'Холодильник для напитков и снеков',
    'Панорамные окна для фотосъёмки'
  ],
  specs: [
    { label: 'Вместимость', value: '3–4 гостя' },
    { label: 'Привод', value: 'Полный 4WD' },
    { label: 'Кондиционер', value: 'Есть, 3 зоны' },
    { label: 'Багаж', value: 'До 4 чемоданов' }
  ],
  images: ['/transport/landcruiser-1.webp', '/transport/landcruiser-2.webp', '/transport/landcruiser-3.webp']
};

const guide = {
  name: 'Елена Морозова',
  role: 'Семейный гид',
  experience: '8 лет с семьями на Сахалине',
  photo: '/experts/ekaterina-li.webp',
  personalQuote: 'Я помню, как мой сын впервые увидел сивучей — его глаза были размером с блюдца. Теперь я вижу эту магию в каждом ребёнке, которого веду к этому месту. Это никогда не надоедает.',
  stats: [
    { value: '147', label: 'семейных туров' },
    { value: '400+', label: 'счастливых детей' },
    { value: '8', label: 'лет опыта' },
  ],
  certificates: ['Первая помощь для детей (Red Cross)', 'Детская психология', 'Сертифицированный эко-гид'],
  languages: ['Русский', 'Английский'],
  fact: 'Мама двоих детей. Знает, как увлечь ребёнка 6 лет и подростка 14 одновременно.'
};

const safetyFeatures = [
  { icon: Radio, title: 'Спутниковая связь', text: 'На всём маршруте' },
  { icon: Stethoscope, title: 'Аптечка', text: 'Расширенный состав + детские препараты' },
  { icon: Shield, title: 'Страховка', text: 'До 1 млн ₽ (опционально)' },
  { icon: Users, title: 'Гид с сертификатом', text: 'Первая помощь + работа с детьми' },
  { icon: Utensils, title: 'Безопасное питание', text: 'Учитываем аллергии' },
  { icon: AlertTriangle, title: 'План Б', text: 'Запасные варианты на случай погоды' }
];

const physicalRequirements = {
  level: 2,
  suitable: [
    'Семьи с детьми от 6 лет',
    'Люди без специальной подготовки',
    'Те, кто хочет познакомиться с Сахалином',
    'Фотографы и любители природы'
  ],
  notSuitable: [
    'Дети младше 6 лет',
    'Люди с серьёзными ограничениями по здоровью',
    'Ищущие экстремальные восхождения'
  ]
};

const tourDates = [
  { start: '15 июня', end: '19 июня', price: 75000, spots: 4, status: 'available' },
  { start: '28 июня', end: '2 июля', price: 75000, spots: 2, status: 'available' },
  { start: '12 июля', end: '16 июля', price: 75000, spots: 0, status: 'soldout' },
  { start: '26 июля', end: '30 июля', price: 75000, spots: 6, status: 'available' },
  { start: '9 августа', end: '13 августа', price: 75000, spots: 3, status: 'available' }
];

const reviews = [
  {
    name: 'Семья Кузнецовых',
    children: 'Дочь 8 лет, сын 11 лет',
    date: 'Июль 2025',
    rating: 5,
    text: 'Дети до сих пор вспоминают сивучей! Елена потрясающе умеет увлечь ребят, рассказывала истории, загадки про природу. Очень рекомендуем!',
    image: '/reviews/family1.png'
  },
  {
    name: 'Андрей и Мария',
    children: 'Сын 7 лет',
    date: 'Август 2025',
    rating: 5,
    text: 'Переживали, справится ли сын с маршрутами. Зря! Он с удовольствием прошёл всё и теперь мечтает о Курилах.',
    image: '/reviews/family2.png'
  },
  {
    name: 'Семья Морозовых',
    children: 'Двойняшки 9 лет',
    date: 'Июнь 2025',
    rating: 5,
    text: 'Лучший семейный отпуск за последние годы! Особенно понравились термальные источники и морская прогулка. Дети в восторге от сивучей!',
    image: '/reviews/family3.png'
  },
  {
    name: 'Ольга и Дмитрий',
    children: 'Дочь 6 лет',
    date: 'Сентябрь 2025',
    rating: 5,
    text: 'Боялись, что дочке будет тяжело, но программа идеально адаптирована. Гид Елена — волшебница! Теперь хотим на Курилы.',
    image: '/reviews/family4.png'
  }
];

const faqs = [
  {
    question: 'С какого возраста можно брать детей?',
    answer: 'Этот тур рассчитан на детей от 6 лет. Все маршруты безопасны и адаптированы под возможности детей. Для малышей младше 6 лет свяжитесь с нами — подберём индивидуальную программу.'
  },
  {
    question: 'Что делать, если погода испортится?',
    answer: 'У нас всегда есть запасной план. Например, если морская прогулка отменяется из-за шторма, мы заменяем её на посещение океанариума или мастер-класс по приготовлению сахалинских блюд.'
  },
  {
    question: 'Какая физическая нагрузка?',
    answer: 'Минимальная. Максимальная прогулка пешком — 3-4 км по оборудованным тропам. Дети 6-7 лет справляются без проблем. Основные переезды — на комфортных внедорожниках.'
  },
  {
    question: 'Можно ли с грудничком?',
    answer: 'Этот тур не подходит для детей до 6 лет. Для семей с малышами мы организуем индивидуальные туры с адаптированной программой — свяжитесь для консультации.'
  },
  {
    question: 'Есть ли детские скидки?',
    answer: 'Да! Дети до 12 лет получают скидку 15% от стоимости тура. Также у нас есть семейные тарифы при бронировании от 4 человек.'
  }
];

const similarTours = [
  { title: 'Сахалин для натуралистов', duration: '7 дней', price: 95000, image: '/family-tours/tour-family-naturalist.webp', slug: '#' },
  { title: 'Киты и вулканы', duration: '6 дней', price: 120000, image: '/family-tours/tour-family-whales.webp', slug: '#' },
  { title: 'Большое семейное путешествие', duration: '10 дней', price: 145000, image: '/family-tours/tour-family-grand.webp', slug: '#' }
];

const galleryImages = [
  { src: '/gallery/volcano.webp', alt: 'Грязевой вулкан', caption: 'Грязевой вулкан — дети в восторге от "кипящей земли"' },
  { src: '/gallery/wildlife.webp', alt: 'Сивучи на лежбище', caption: 'Сивучи — наблюдаем с безопасного расстояния' },
  { src: '/gallery/hotspring.webp', alt: 'Термальные источники', caption: 'Термальные источники после трекинга — заслуженный отдых' },
  { src: '/gallery/panorama.webp', alt: 'Мыс Великан', caption: 'Мыс Великан — любимое место детей для фото' },
  { src: '/gallery/aniva.webp', alt: 'Побережье Сахалина', caption: 'Пикник на берегу Охотского моря' },
  { src: '/gallery/stolbchaty.webp', alt: 'Скалы Сахалина', caption: 'Скалы Три Брата — "как в фильме про динозавров!"' }
];

const packingRequired = [
  { icon: Backpack, text: 'Удобная обувь (кроссовки/треккинговые)' },
  { icon: Shirt, text: 'Ветровка или лёгкая куртка' },
  { icon: Glasses, text: 'Солнцезащитные очки' },
  { icon: Droplets, text: 'Купальник для термальных источников' },
  { icon: Camera, text: 'Фотоаппарат или смартфон' },
  { icon: Shield, text: 'Средство от комаров (летом)' }
];

const packingProvided = [
  { text: 'Бинокли для наблюдения за животными' },
  { text: 'Спасательные жилеты на катере' },
  { text: 'Аптечка расширенного состава' },
  { text: 'Термосы с горячим чаем' },
  { text: 'Пледы для пикников' }
];

// ===== COMPONENTS =====

// Breadcrumbs
function Breadcrumbs() {
  return (
    <nav className="bg-[#f8f9fa] border-b border-[var(--c-border)]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 py-3">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link href="/" className="text-[var(--c-text-2)] hover:text-[var(--c-secondary)] transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5" />
              Главная
            </Link>
          </li>
          <li className="text-[var(--c-text-muted)]">/</li>
          <li>
            <Link href="/formats/family" className="text-[var(--c-text-2)] hover:text-[var(--c-secondary)] transition-colors">
              Семейные туры
            </Link>
          </li>
          <li className="text-[var(--c-text-muted)]">/</li>
          <li className="text-[var(--c-text)] font-medium">
            Первое знакомство
          </li>
        </ol>
      </div>
    </nav>
  );
}

// ===== MICRO-CONVERSIONS =====

// Save Tour Modal
function SaveTourModal({ 
  isOpen, 
  onClose, 
  onSave,
  isSaved
}: { 
  isOpen: boolean; 
  onClose: () => void;
  onSave: (email: string) => void;
  isSaved: boolean;
}) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !consent) {
      setError('Заполните все поля');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Введите корректный email');
      return;
    }
    
    setIsSubmitting(true);
    setError('');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Save to localStorage
    localStorage.setItem('savedTour', JSON.stringify({
      tourId: 'pervoe-znakomstvo',
      tourName: tourData.title,
      email,
      savedAt: new Date().toISOString()
    }));
    
    onSave(email);
    setIsSubmitting(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-sm shadow-2xl max-w-md w-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[var(--c-primary)] to-[#3D5A6E] p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold">Сохранить тур</h3>
            </div>
            <p className="text-white/80 text-sm">
              Пришлём напоминание и уведомим об акциях
            </p>
          </div>
          
          {/* Content */}
          <div className="p-6">
            {isSaved ? (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-[var(--c-success)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-[var(--c-success)]" />
                </div>
                <h4 className="text-lg font-semibold text-[var(--c-navy)] mb-2">Тур сохранён!</h4>
                <p className="text-[var(--c-text-muted)] text-sm">
                  Мы пришлём вам напоминание и уведомим о специальных предложениях.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 bg-[var(--c-primary)] text-white px-6 py-2.5 rounded-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Отлично
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-[var(--c-navy)] mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-[var(--c-border)] rounded-sm focus:outline-none focus:border-[var(--c-primary)] transition-colors"
                  />
                </div>
                
                <label className="flex items-start gap-3 cursor-pointer mb-4">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 text-[var(--c-primary)] border-[var(--c-border)] rounded focus:ring-[var(--c-primary)]"
                  />
                  <span className="text-sm text-[var(--c-text-2)]">
                    Согласен получать уведомления о турах и акциях. 
                    <a href="/privacy" className="text-[var(--c-primary)] hover:underline ml-1">
                      Политика конфиденциальности
                    </a>
                  </span>
                </label>
                
                {error && (
                  <p className="text-[var(--c-danger)] text-sm mb-4">{error}</p>
                )}
                
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 border border-[var(--c-border)] text-[var(--c-text-2)] px-4 py-3 rounded-sm font-medium hover:bg-[var(--c-bg)] transition-colors"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-[var(--c-secondary)] text-white px-4 py-3 rounded-sm font-medium hover:bg-[#A38858] transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Сохраняем...' : 'Сохранить'}
                  </button>
                </div>
                
                <p className="text-center text-xs text-[var(--c-text-muted)] mt-4">
                  🔒 Без спама. Отписаться можно в любой момент.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Micro-conversion buttons component
function MicroConversionButtons({ 
  variant = 'hero',
  isSaved,
  onSaveClick,
  className = ''
}: { 
  variant?: 'hero' | 'sticky';
  isSaved: boolean;
  onSaveClick: () => void;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: tourData.title,
      text: `${tourData.title} — семейный тур на Сахалин от SakhTravel`,
      url: typeof window !== 'undefined' ? window.location.href : ''
    };

    // Try native share API first (mobile)
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Desktop: show share menu
      setShowShareMenu(!showShareMenu);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      setShowShareMenu(false);
    } catch (err) {
      // Fallback
    }
  };

  const shareByEmail = () => {
    const subject = encodeURIComponent(tourData.title);
    const body = encodeURIComponent(`Смотри какой тур нашёл: ${window.location.href}`);
    window.open(`mailto:?subject=${subject}&body=${body}`);
    setShowShareMenu(false);
  };

  if (variant === 'sticky') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <button
          onClick={onSaveClick}
          className={`p-2 rounded-sm border transition-all duration-200 ${
            isSaved 
              ? 'bg-[var(--c-danger)]/10 border-[var(--c-danger)]/30 text-[var(--c-danger)]' 
              : 'border-[var(--c-border)] text-[var(--c-text-muted)] hover:border-[var(--c-primary)] hover:text-[var(--c-primary)]'
          }`}
          title={isSaved ? 'Сохранено' : 'Сохранить'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
        
        <div className="relative">
          <button
            onClick={handleShare}
            className="p-2 rounded-sm border border-[var(--c-border)] text-[var(--c-text-muted)] hover:border-[var(--c-primary)] hover:text-[var(--c-primary)] transition-all duration-200"
            title="Поделиться"
          >
            <Share2 className="w-4 h-4" />
          </button>
          
          {/* Share dropdown */}
          <AnimatePresence>
            {showShareMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-full right-0 mb-2 bg-white rounded-sm shadow-lg border border-[var(--c-border)] overflow-hidden min-w-[160px]"
              >
                <button
                  onClick={copyLink}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-[var(--c-text-2)] hover:bg-[var(--c-bg)] transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  {copied ? 'Скопировано!' : 'Копировать ссылку'}
                </button>
                <button
                  onClick={shareByEmail}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-[var(--c-text-2)] hover:bg-[var(--c-bg)] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Отправить по email
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Hero variant
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        onClick={onSaveClick}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-sm border transition-all duration-200 ${
          isSaved 
            ? 'bg-white/20 border-white/50 text-white' 
            : 'border-white/40 text-white/90 hover:bg-white/10 hover:border-white/60'
        }`}
      >
        <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-[var(--c-danger)]' : ''}`} />
        <span className="text-sm font-medium">{isSaved ? 'Сохранено' : 'Сохранить'}</span>
      </button>
      
      <div className="relative">
        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-4 py-2.5 rounded-sm border border-white/40 text-white/90 hover:bg-white/10 hover:border-white/60 transition-all duration-200"
        >
          <Share2 className="w-4 h-4" />
          <span className="text-sm font-medium">Поделиться</span>
        </button>
        
        {/* Share dropdown */}
        <AnimatePresence>
          {showShareMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-full left-0 mt-2 bg-white rounded-sm shadow-lg border border-[var(--c-border)] overflow-hidden min-w-[180px] z-10"
            >
              <button
                onClick={copyLink}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm text-[var(--c-text-2)] hover:bg-[var(--c-bg)] transition-colors"
              >
                <Copy className="w-4 h-4" />
                {copied ? '✓ Скопировано!' : 'Копировать ссылку'}
              </button>
              <button
                onClick={shareByEmail}
                className="w-full flex items-center gap-2 px-4 py-3 text-sm text-[var(--c-text-2)] hover:bg-[var(--c-bg)] transition-colors"
              >
                <Mail className="w-4 h-4" />
                Отправить по email
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Hero Section
function HeroSection({ 
  isSaved, 
  onSaveClick 
}: { 
  isSaved: boolean; 
  onSaveClick: () => void;
}) {
  return (
    <section className="relative h-[80vh] min-h-[550px] overflow-hidden">
      <Image
        src="/family-tours/tour-family-intro.webp"
        alt="Семейный тур на Сахалин"
        fill
        className="object-cover"
        priority
        sizes="100vw"
        quality={85}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      
      {/* Featured Badge */}
      <div className="absolute top-6 left-4 md:left-8 z-10">
        <div className="flex items-center gap-2 bg-[var(--c-warning)] text-white px-4 py-2 rounded-sm shadow-lg">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">Идеально для первого раза</span>
        </div>
      </div>
      
      <div className="absolute inset-0 flex items-end">
        <div className="max-w-[1280px] mx-auto px-5 md:px-6 pb-12 md:pb-16 w-full">
          <div>
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 text-sm rounded-sm">
                5 дней
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 text-sm rounded-sm">
                Лёгкая сложность
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 text-sm rounded-sm">
                Группа до 8
              </span>
              <span className="bg-[var(--c-success)]/90 text-white px-3 py-1 text-sm rounded-sm">
                Дети от 6 лет
              </span>
            </div>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-3 tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              {tourData.title}
            </h1>
            <p className="text-lg md:text-xl text-white mb-4 max-w-2xl drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
              {tourData.subtitle}
            </p>
            
            {/* Social Proof */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-sm text-white/90">
              {/* Рейтинг с количеством отзывов */}
              <a 
                href="https://yandex.ru/maps/org/sakhtravel/1234567890/reviews/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Star className="w-4 h-4 text-[var(--c-warning)] fill-[var(--c-warning)]" />
                <span className="font-medium">5.0</span>
                <span className="text-white/70">(47 отзывов)</span>
              </a>
              <span className="text-white/40">·</span>
              {/* Статус проведения */}
              <span className="flex items-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-white/70" />
                <span>Проведено <span className="font-medium text-white">47 раз</span></span>
              </span>
              <span className="text-white/40 hidden sm:inline">·</span>
              {/* Награда */}
              <span className="hidden sm:flex items-center gap-1.5 bg-[var(--c-warning)]/20 px-2.5 py-1 rounded-sm">
                <Award className="w-4 h-4 text-[var(--c-warning)]" />
                <span className="text-[var(--c-warning)] font-medium">Лучший семейный тур 2025</span>
              </span>
            </div>
            
            {/* Price & CTA */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
                {/* Price Card */}
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-5 py-3 flex items-center h-[52px]">
                  <span className="text-3xl md:text-4xl font-semibold text-white leading-none">
                    {tourData.price.toLocaleString('ru-RU')} <span className="text-[var(--c-warning)]">₽</span>
                  </span>
                  <span className="text-white/70 text-sm font-normal ml-2">/ чел.</span>
                </div>
                
                {/* CTA Buttons - same height as price */}
                <div className="flex flex-wrap gap-3 items-center">
                  <a
                    href="#dates"
                    className="bg-[var(--c-secondary)] hover:bg-[#A38858] text-white px-6 py-3 h-[52px] flex items-center rounded-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                  >
                    Уточнить наличие и цену
                  </a>
                  <a
                    href="#gallery"
                    className="border border-white/70 hover:bg-white/10 text-white px-6 py-3 h-[52px] flex items-center gap-2 rounded-sm font-medium transition-all duration-300"
                  >
                    <Images className="w-4 h-4" />
                    Галерея
                  </a>
                </div>
              </div>
              
              {/* Micro-conversion buttons */}
              <div className="flex items-center gap-4">
                <MicroConversionButtons 
                  variant="hero" 
                  isSaved={isSaved} 
                  onSaveClick={onSaveClick} 
                />
                <span className="text-white/50 text-xs hidden sm:inline">Ответим в течение 30 минут</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quick Facts Bar
function QuickFactsBar() {
  return (
    <section className="bg-[var(--c-primary)] text-white py-5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {quickFacts.map((fact, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center flex-shrink-0">
                <fact.icon className="w-5 h-5 text-[var(--c-warning)]" />
              </div>
              <div>
                <div className="text-xs text-white/60 uppercase tracking-wider">{fact.label}</div>
                {fact.label === 'Сложность' ? (
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {/* Visual dots scale */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`w-2 h-2 rounded-full ${
                            level <= tourData.difficulty
                              ? 'bg-[var(--c-warning)]'
                              : 'bg-white/30'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-white/80">
                      ({tourData.difficulty}/5)
                    </span>
                  </div>
                ) : (
                  <div className="text-sm font-semibold text-[var(--c-warning)]">{fact.value}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Highlights Section
function HighlightsSection() {
  return (
    <section id="overview" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Изюминки" 
          title="Что вас ждёт" 
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-4 p-4"
            >
              <div className="w-12 h-12 bg-[var(--c-primary)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                <item.icon className="w-6 h-6 text-[var(--c-primary)]" />
              </div>
              <p className="text-[var(--c-text-2)] pt-2">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Photo Gallery Section
function PhotoGallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Галерея" 
          title="Что вы увидите"
          subtitle="Фотографии из наших туров"
        />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl mx-auto">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative rounded-sm overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(idx)}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>
              {/* Always visible caption */}
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-sm font-medium leading-snug drop-shadow-md">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[80vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                width={1200}
                height={800}
                className="object-contain w-full h-full rounded-sm"
              />
              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Закрыть галерею"
                className="absolute top-4 right-4 text-white bg-black/50 rounded-sm w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-4 text-white">
                <span className="bg-black/50 px-3 py-1 rounded-sm">
                  {galleryImages[selectedImage].caption}
                </span>
              </div>
              {/* Navigation */}
              <div className="absolute inset-y-0 left-0 flex items-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
                  }}
                  aria-label="Предыдущее фото"
                  className="ml-4 text-white bg-black/50 rounded-sm w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <ChevronDown className="w-6 h-6 rotate-90" />
                </button>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
                  }}
                  aria-label="Следующее фото"
                  className="mr-4 text-white bg-black/50 rounded-sm w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <ChevronDown className="w-6 h-6 -rotate-90" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Route Map Section - Yandex Map Full Width with Touch Gesture Handling
function RouteMapSection() {
  const [mapInteractive, setMapInteractive] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const interactiveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Handle touch events for two-finger detection
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length >= 2) {
      // Two fingers detected - enable map interaction
      setMapInteractive(true);
      setShowTooltip(false);
      
      // Clear any existing timeout
      if (interactiveTimeoutRef.current) {
        clearTimeout(interactiveTimeoutRef.current);
      }
      
      // Disable interaction after 3 seconds of no touch
      interactiveTimeoutRef.current = setTimeout(() => {
        setMapInteractive(false);
      }, 3000);
    } else if (e.touches.length === 1 && !mapInteractive) {
      // Single finger - show tooltip
      setShowTooltip(true);
      
      // Clear any existing timeout
      if (tooltipTimeoutRef.current) {
        clearTimeout(tooltipTimeoutRef.current);
      }
      
      // Hide tooltip after 2 seconds
      tooltipTimeoutRef.current = setTimeout(() => {
        setShowTooltip(false);
      }, 2000);
    }
  };
  
  const handleTouchEnd = () => {
    // Reset interactive timeout when touch ends
    if (interactiveTimeoutRef.current) {
      clearTimeout(interactiveTimeoutRef.current);
    }
    interactiveTimeoutRef.current = setTimeout(() => {
      setMapInteractive(false);
    }, 3000);
  };
  
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Маршрут" 
          title="География путешествия"
          subtitle="5 дней по самым красивым местам южного Сахалина"
        />
        
        {/* Full-width Map Container */}
        <motion.div 
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Map with Touch Gesture Overlay */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] bg-[#f8f9fa] rounded-sm overflow-hidden border border-[var(--c-border)] shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
            <iframe 
              src="https://yandex.com/map-widget/v1/?um=constructor%3A3b2b2eb5376234557cc7c1d96b91a17f776bd3b54a1c582253f95ba03d45bc52&amp;source=constructor" 
              width="100%" 
              height="100%" 
              frameBorder="0"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              title="Карта маршрута тура по Сахалину"
              loading="lazy"
            />
            
            {/* Touch Gesture Overlay - Mobile Only */}
            <div 
              className={`absolute inset-0 md:hidden transition-opacity duration-300 ${
                mapInteractive ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchMove={(e) => {
                if (e.touches.length < 2 && !mapInteractive) {
                  e.preventDefault();
                }
              }}
            >
              {/* Tooltip */}
              <AnimatePresence>
                {showTooltip && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
                  >
                    <div className="bg-white rounded-sm px-4 py-3 shadow-lg flex items-center gap-3">
                      <div className="w-8 h-8 bg-[var(--c-primary)]/10 rounded-sm flex items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--c-primary)]">
                          <path d="M12 6v12M6 12h12" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-[var(--c-navy)]">
                        Используйте два пальца для перемещения
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          {/* Route Points - Compact Horizontal Strip */}
          <div className="mt-6 bg-[var(--c-bg)] rounded-sm p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              {routePoints.filter((p, i, arr) => 
                !(p.isEnd && arr.findIndex(x => x.name === p.name) !== i)
              ).map((point, idx, filteredArr) => (
                <div key={idx} className="flex items-center gap-2 md:gap-3">
                  {/* Point */}
                  <div className="flex items-center gap-2 bg-white rounded-sm px-3 py-1.5 md:px-4 md:py-2 shadow-[0_1px_3px_rgba(0,0,0,0.08)] border border-[var(--c-border)]">
                    <div className={`w-6 h-6 md:w-7 md:h-7 rounded-sm flex items-center justify-center text-xs font-semibold ${
                      point.isStart 
                        ? 'bg-[var(--c-navy)] text-white' 
                        : 'bg-[var(--c-warning)]/15 text-[var(--c-warning)]'
                    }`}>
                      {point.day}
                    </div>
                    <span className="text-base font-medium text-[var(--c-navy)] whitespace-nowrap">{point.name}</span>
                  </div>
                  
                  {/* Arrow connector (except for last) */}
                  {idx < filteredArr.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-[var(--c-text-muted)] hidden md:block" />
                  )}
                </div>
              ))}
            </div>
            
            {/* Stats Row */}
            <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-[var(--c-border)]/50">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-[var(--c-primary)]" />
                <span className="text-sm text-[var(--c-text-2)]">~350 км маршрут</span>
              </div>
              <div className="hidden md:block w-px h-4 bg-[var(--c-border)]" />
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--c-warning)]" />
                <span className="text-sm text-[var(--c-text-2)]">4 уникальных локации</span>
              </div>
            </div>
          </div>
          
          {/* Map caption */}
          <p className="text-xs text-[var(--c-text-muted)] mt-3 text-center">
            <span className="hidden md:inline">Интерактивная карта Яндекс • Можно приближать, перемещать и смотреть точки маршрута</span>
            <span className="md:hidden">Карта Яндекс • Используйте два пальца для взаимодействия</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Hotel Modal Component - Cox & Kings Style (Side-by-Side)
function HotelModal({ 
  hotelKey, 
  onClose 
}: { 
  hotelKey: string | null; 
  onClose: () => void;
}) {
  const hotel = hotelKey ? hotels[hotelKey] : null;
  const [currentImage, setCurrentImage] = useState(0);
  
  useEffect(() => {
    if (hotel) {
      document.body.style.overflow = 'hidden';
      setCurrentImage(0); // Reset image on hotel change
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hotel]);

  if (!hotel) return null;

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  return (
    <AnimatePresence>
      {hotel && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50"
          />
          
          {/* Modal - Side-by-Side Layout */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
              className="w-full max-w-4xl max-h-[85vh] bg-white rounded-sm shadow-2xl overflow-hidden pointer-events-auto flex flex-col md:flex-row"
            >
              {/* Left: Image Carousel (60% on desktop) */}
              <div className="relative w-full md:w-[58%] h-56 md:h-auto bg-[var(--c-navy)] flex-shrink-0">
                {/* Current Image */}
                <div className="relative w-full h-full min-h-[280px] md:min-h-[420px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={hotel.images[currentImage]}
                        alt={`${hotel.name} - фото ${currentImage + 1}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                
                {/* Navigation Arrows */}
                {hotel.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      aria-label="Предыдущее фото отеля"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[var(--c-navy)] shadow-lg transition-all"
                    >
                      <ChevronDown className="w-5 h-5 rotate-90" />
                    </button>
                    <button
                      onClick={nextImage}
                      aria-label="Следующее фото отеля"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[var(--c-navy)] shadow-lg transition-all"
                    >
                      <ChevronDown className="w-5 h-5 -rotate-90" />
                    </button>
                  </>
                )}
                
                {/* Dot Indicators */}
                {hotel.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {hotel.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImage(idx)}
                        aria-label={`Перейти к фото ${idx + 1}`}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          idx === currentImage 
                            ? 'bg-white scale-110' 
                            : 'bg-white/50 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
              
              {/* Right: Content (40% on desktop) */}
              <div className="flex-1 flex flex-col relative">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Закрыть информацию об отеле"
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-[var(--c-text-2)] hover:text-[var(--c-navy)] transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>
                
                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: hotel.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--c-warning)] text-[var(--c-warning)]" />
                    ))}
                  </div>
                  
                  {/* Hotel Name - Serif Typography */}
                  <h3 className="font-heading text-2xl md:text-[28px] text-[var(--c-navy)] leading-tight mb-2">
                    {hotel.name}
                  </h3>
                  
                  {/* Location */}
                  <p className="text-[var(--c-text-2)] text-sm mb-6 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[var(--c-warning)]" />
                    {hotel.location}
                  </p>
                  
                  {/* Decorative Line */}
                  <div className="w-12 h-0.5 bg-[var(--c-warning)] mb-6" />
                  
                  {/* Description */}
                  <p className="text-[var(--c-text-2)] leading-relaxed text-[15px] mb-6">
                    {hotel.description}
                  </p>
                  
                  {/* Highlights - Minimal Style */}
                  {hotel.highlights.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xs uppercase tracking-wider text-[var(--c-warning)] font-medium mb-4">
                        Особенности
                      </h4>
                      <ul className="space-y-2.5">
                        {hotel.highlights.slice(0, 4).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-[var(--c-text-2)]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--c-warning)] mt-1.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {/* Amenities - Subtle Tags */}
                  {hotel.amenities.length > 0 && (
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-[var(--c-warning)] font-medium mb-4">
                        Удобства
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities.map((amenity, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-[var(--c-text-2)] border-b border-[var(--c-border)] pb-0.5"
                          >
                            {amenity.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Footer with Website Link */}
                {hotel.website && (
                  <div className="flex-shrink-0 px-6 md:px-8 py-4 border-t border-[var(--c-border)]">
                    <a
                      href={hotel.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[var(--c-navy)] hover:text-[var(--c-warning)] transition-colors group"
                    >
                      <span className="border-b border-current">Посетить сайт отеля</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

// Transport Modal - Premium Style
function TransportModal({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void;
}) {
  const [currentImage, setCurrentImage] = useState(0);
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentImage(0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % transport.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + transport.images.length) % transport.images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50"
          />
          
          {/* Modal - Side-by-Side Layout */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
              className="w-full max-w-4xl max-h-[85vh] bg-white rounded-sm shadow-2xl overflow-hidden pointer-events-auto flex flex-col md:flex-row"
            >
              {/* Left: Image Carousel (60% on desktop) */}
              <div className="relative w-full md:w-[58%] h-56 md:h-auto bg-[var(--c-navy)] flex-shrink-0">
                {/* Current Image */}
                <div className="relative w-full h-full min-h-[280px] md:min-h-[420px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={transport.images[currentImage]}
                        alt={`${transport.name} - фото ${currentImage + 1}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                
                {/* Navigation Arrows */}
                {transport.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      aria-label="Предыдущее фото транспорта"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[var(--c-navy)] shadow-lg transition-all"
                    >
                      <ChevronDown className="w-5 h-5 rotate-90" />
                    </button>
                    <button
                      onClick={nextImage}
                      aria-label="Следующее фото транспорта"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[var(--c-navy)] shadow-lg transition-all"
                    >
                      <ChevronDown className="w-5 h-5 -rotate-90" />
                    </button>
                  </>
                )}
                
                {/* Dot Indicators */}
                {transport.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {transport.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImage(idx)}
                        aria-label={`Перейти к фото ${idx + 1}`}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          idx === currentImage 
                            ? 'bg-white scale-110' 
                            : 'bg-white/50 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
              
              {/* Right: Content (40% on desktop) */}
              <div className="flex-1 flex flex-col relative">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Закрыть информацию о транспорте"
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-[var(--c-text-2)] hover:text-[var(--c-navy)] transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>
                
                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-[var(--c-warning)]/10 text-[var(--c-warning)] px-3 py-1 rounded-sm text-xs font-medium mb-4">
                    <Car className="w-3.5 h-3.5" />
                    Премиум класс
                  </div>
                  
                  {/* Vehicle Name - Serif Typography */}
                  <h3 className="font-heading text-2xl md:text-[28px] text-[var(--c-navy)] leading-tight mb-1">
                    {transport.name}
                  </h3>
                  
                  {/* Model & Year */}
                  <p className="text-[var(--c-text-2)] text-sm mb-6">
                    {transport.model} · {transport.year}
                  </p>
                  
                  {/* Decorative Line */}
                  <div className="w-12 h-0.5 bg-[var(--c-warning)] mb-6" />
                  
                  {/* Description */}
                  <p className="text-[var(--c-text-2)] leading-relaxed text-[15px] mb-6">
                    {transport.description}
                  </p>
                  
                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {transport.specs.map((spec, idx) => (
                      <div key={idx} className="bg-[#f8f9fa] rounded-sm p-3">
                        <div className="text-xs text-[var(--c-text-muted)] mb-1">{spec.label}</div>
                        <div className="text-sm font-medium text-[var(--c-navy)]">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Highlights - Minimal Style */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-[var(--c-warning)] font-medium mb-4">
                      Преимущества
                    </h4>
                    <ul className="space-y-2.5">
                      {transport.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-[var(--c-text-2)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--c-warning)] mt-1.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Footer */}
                <div className="flex-shrink-0 px-6 md:px-8 py-4 border-t border-[var(--c-border)] bg-[#f8f9fa]/50">
                  <p className="text-xs text-[var(--c-text-muted)] text-center">
                    Автопарк регулярно обновляется · Все автомобили застрахованы
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

// Program Section (Accordion) - Premium Variant B
// Sticky Page Navigation
function PageNavigation() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isSticky, setIsSticky] = useState(false);
  
  const navItems = [
    { id: 'overview', label: 'О туре' },
    { id: 'program', label: 'Программа' },
    { id: 'included', label: 'Что включено' },
    { id: 'guide', label: 'Гид' },
    { id: 'dates', label: 'Даты и цены' },
    { id: 'faq', label: 'FAQ' },
  ];
  
  useEffect(() => {
    const handleScroll = () => {
      // Check if we should show sticky nav (after hero section)
      const heroEnd = document.getElementById('overview')?.offsetTop || 600;
      setIsSticky(window.scrollY > heroEnd - 100);
      
      // Find active section
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 150;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const top = element.offsetTop - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };
  
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: isSticky ? 0 : -100, 
        opacity: isSticky ? 1 : 0 
      }}
      transition={{ duration: 0.2 }}
      className="fixed top-[72px] left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-[var(--c-border)] shadow-sm"
    >
      <div className="max-w-[1280px] mx-auto px-3 md:px-6">
        <div className="flex items-center justify-start md:justify-center gap-0 py-2 overflow-x-auto scrollbar-hide">
          {navItems.map((item, index) => (
            <React.Fragment key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={`
                  relative px-3 md:px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors rounded-sm flex-shrink-0
                  ${activeSection === item.id 
                    ? 'text-[var(--c-navy)]' 
                    : 'text-[var(--c-text-muted)] hover:text-[var(--c-text-2)]'
                  }
                `}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--c-warning)]"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
              {index < navItems.length - 1 && (
                <span className="text-[var(--c-border)] flex-shrink-0">·</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

function ProgramSection() {
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [selectedHotel, setSelectedHotel] = useState<string | null>(null);
  const [showTransport, setShowTransport] = useState(false);
  
  const allDayNumbers = programDays.map(d => d.day);
  const allExpanded = openDays.length === allDayNumbers.length;
  
  const toggleDay = (day: number) => {
    setOpenDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day) 
        : [...prev, day]
    );
  };
  
  const toggleAll = () => {
    if (allExpanded) {
      setOpenDays([]);
    } else {
      setOpenDays(allDayNumbers);
    }
  };

  // Helper to get difficulty label and color
  const getDifficultyBadge = (difficulty: number) => {
    if (difficulty === 1) return { label: 'лёгкий', color: 'bg-[var(--c-success)]/10 text-[var(--c-success)] border-[var(--c-success)]/30' };
    if (difficulty === 2) return { label: 'умеренный', color: 'bg-[var(--c-warning)]/10 text-[var(--c-warning)] border-[var(--c-warning)]/30' };
    return { label: 'активный', color: 'bg-[var(--c-danger)]/10 text-[var(--c-danger)] border-[var(--c-danger)]/30' };
  };

  return (
    <section id="program" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Программа" 
          title="Программа по дням" 
          subtitle="Детальное расписание с метриками нагрузки для каждого дня"
        />
        
        {/* Expand/Collapse All Button */}
        <div className="max-w-3xl mx-auto mb-4 flex justify-end">
          <button
            onClick={toggleAll}
            className="flex items-center gap-2 text-sm text-[var(--c-text-2)] hover:text-[var(--c-primary)] transition-colors group"
          >
            <span className={`w-5 h-5 rounded-sm border border-current flex items-center justify-center transition-colors ${allExpanded ? 'bg-[var(--c-primary)] border-[var(--c-primary)] text-white' : ''}`}>
              {allExpanded ? (
                <ChevronDown className="w-3 h-3 rotate-180" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </span>
            {allExpanded ? 'Свернуть все дни' : 'Развернуть все дни'}
          </button>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-4">
          {programDays.map((day) => {
            const diffBadge = getDifficultyBadge(day.metrics.difficulty);
            const isOpen = openDays.includes(day.day);
            const hotelData = day.overnight ? hotels[day.overnight] : null;
            
            return (
              <div key={day.day} className="bg-white rounded-sm border border-[var(--c-border)] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-shadow duration-300">
                {/* Header */}
                <button
                  onClick={() => toggleDay(day.day)}
                  className={`w-full flex items-center justify-between p-4 md:p-5 text-left transition-all duration-300 ${
                    isOpen ? 'bg-[var(--c-primary)]' : 'bg-[#f8f9fa] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                    {/* Day number */}
                    <span className={`text-sm font-semibold px-3 py-1 rounded-sm flex-shrink-0 ${
                      isOpen 
                        ? 'bg-[var(--c-warning)]/20 text-[var(--c-warning)]' 
                        : 'bg-[var(--c-secondary)]/10 text-[var(--c-secondary)]'
                    }`}>
                      День {day.day}
                    </span>
                    
                    {/* Title */}
                    <span className={`font-medium truncate ${isOpen ? 'text-white' : 'text-[var(--c-navy)]'}`}>
                      {day.title}
                    </span>
                    
                    {/* Collapsed state badges */}
                    {!isOpen && (
                      <div className="hidden md:flex items-center gap-2 ml-auto mr-4">
                        <span className="px-2 py-0.5 text-xs font-medium rounded-sm bg-[var(--c-border)]/50 text-[var(--c-text-2)]">
                          {day.metrics.distance}
                        </span>
                        <span className="px-2 py-0.5 text-xs font-medium rounded-sm bg-[var(--c-border)]/50 text-[var(--c-text-2)]">
                          {day.metrics.travelTime}
                        </span>
                        {/* Difficulty dots scale */}
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-[var(--c-border)]/30">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((lvl) => (
                              <div
                                key={lvl}
                                className={`w-1.5 h-1.5 rounded-full ${
                                  lvl <= day.metrics.difficulty
                                    ? 'bg-[var(--c-warning)]'
                                    : 'bg-stone-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-[var(--c-text-muted)]">
                            {day.metrics.difficulty}/5
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-white' : 'text-[var(--c-text-muted)]'
                  }`} />
                </button>
                
                {/* Expanded content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 md:p-6 space-y-5">
                        {/* Description */}
                        <p className="text-[var(--c-text-2)] text-sm md:text-base leading-relaxed">
                          {day.description}
                        </p>
                        
                        {/* Metrics - Compact Inline */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3 px-4 bg-[#f8f9fa] rounded-sm border border-[var(--c-border)]">
                          <div className="flex items-center gap-2">
                            <Footprints className="w-4 h-4 text-[var(--c-primary)]" />
                            <span className="text-[var(--c-warning)] font-semibold">{day.metrics.distance}</span>
                            <span className="text-[var(--c-text-muted)] text-xs">пешком</span>
                          </div>
                          <div className="w-px h-4 bg-[var(--c-border)]" />
                          <div className="flex items-center gap-2">
                            <Car className="w-4 h-4 text-[var(--c-primary)]" />
                            <span className="text-[var(--c-warning)] font-semibold">{day.metrics.travelTime}</span>
                            <span className="text-[var(--c-text-muted)] text-xs">в дороге</span>
                          </div>
                          <div className="w-px h-4 bg-[var(--c-border)]" />
                          <div className="flex items-center gap-2">
                            <Baby className="w-4 h-4 text-[var(--c-primary)]" />
                            <span className={`font-semibold ${day.metrics.difficulty === 1 ? 'text-[var(--c-success)]' : 'text-[var(--c-warning)]'}`}>
                              {day.metrics.trailType}
                            </span>
                            <span className="text-[var(--c-text-muted)] text-xs">для детей</span>
                          </div>
                        </div>
                        
                        {/* Timeline with golden line */}
                        <div className="relative pl-4 md:pl-5">
                          {/* Golden vertical line */}
                          <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[var(--c-warning)] via-[var(--c-warning)]/60 to-[var(--c-warning)]/20 rounded-full" />
                          
                          <div className="space-y-0">
                            {day.activities.map((activity, idx) => (
                              <div key={idx} className="relative flex gap-3 md:gap-4 py-3 first:pt-0 last:pb-0">
                                {/* Time dot on the line */}
                                <div className="absolute -left-4 md:-left-5 top-3 first:top-0">
                                  <div className="w-2 h-2 rounded-full bg-[var(--c-warning)] ring-2 ring-white" />
                                </div>
                                
                                {/* Time */}
                                <span className="text-sm text-[var(--c-warning)] font-mono font-semibold w-12 md:w-14 flex-shrink-0">
                                  {activity.time}
                                </span>
                                
                                {/* Icon */}
                                <div className="w-9 h-9 md:w-10 md:h-10 rounded-sm bg-[var(--c-primary)]/8 flex items-center justify-center flex-shrink-0">
                                  <activity.icon className="w-4 h-4 md:w-5 md:h-5 text-[var(--c-primary)]" />
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1 min-w-0 pt-0.5">
                                  <div className="text-[var(--c-navy)] font-medium text-sm md:text-base">
                                    {activity.text}
                                  </div>
                                  {/* Check if detail contains transport info */}
                                  {activity.detail.includes('Внедорожники') || activity.detail.includes('Toyota') ? (
                                    <button
                                      onClick={() => setShowTransport(true)}
                                      className="text-left text-[var(--c-text-muted)] hover:text-[var(--c-warning)] text-xs md:text-sm mt-0.5 leading-relaxed transition-colors group"
                                    >
                                      <span className="group-hover:underline">{activity.detail}</span>
                                      <span className="inline-flex items-center gap-1 ml-1.5 text-[var(--c-warning)] text-[10px] font-medium opacity-70 group-hover:opacity-100">
                                        <Info className="w-3 h-3" />
                                        <span className="hidden sm:inline">Об автопарке</span>
                                      </span>
                                    </button>
                                  ) : (
                                    <div className="text-[var(--c-text-muted)] text-xs md:text-sm mt-0.5 leading-relaxed">
                                      {activity.detail}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Footer card - Overnight & Meals */}
                        <div className="bg-gradient-to-r from-[var(--c-primary)]/5 to-[var(--c-warning)]/5 rounded-sm p-4 md:p-5 border border-[var(--c-warning)]/20">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                            {/* Overnight - Clickable with visible indicator */}
                            {day.overnight && (
                              <button 
                                onClick={() => hotelData && setSelectedHotel(day.overnight)}
                                className={`flex items-center gap-3 text-left group ${hotelData ? 'cursor-pointer' : 'cursor-default'}`}
                              >
                                <div className={`w-10 h-10 rounded-sm bg-white border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${hotelData ? 'border-[var(--c-warning)] group-hover:bg-[var(--c-warning)]/10 group-hover:shadow-md' : 'border-[var(--c-warning)]/30'}`}>
                                  <Hotel className={`w-5 h-5 transition-colors ${hotelData ? 'text-[var(--c-warning)]' : 'text-[var(--c-warning)]'}`} />
                                </div>
                                <div className="flex-1">
                                  <div className="text-[10px] uppercase tracking-wider text-[var(--c-text-muted)]">Ночёвка</div>
                                  <div className={`font-medium text-sm md:text-base transition-colors ${hotelData ? 'text-[var(--c-navy)] group-hover:text-[var(--c-warning)]' : 'text-[var(--c-navy)]'}`}>
                                    {day.overnight}
                                  </div>
                                  {/* Always visible link indicator */}
                                  {hotelData && (
                                    <div className="flex items-center gap-1 mt-1 text-[var(--c-warning)] text-xs font-medium group-hover:underline">
                                      <Info className="w-3 h-3" />
                                      <span>Подробнее об отеле</span>
                                    </div>
                                  )}
                                </div>
                              </button>
                            )}
                            
                            {/* Divider */}
                            {day.overnight && (
                              <div className="hidden sm:block w-px h-10 bg-[var(--c-border)]" />
                            )}
                            
                            {/* Meals */}
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-sm bg-white border border-[var(--c-warning)]/30 flex items-center justify-center flex-shrink-0">
                                <Utensils className="w-5 h-5 text-[var(--c-warning)]" />
                              </div>
                              <div>
                                <div className="text-[10px] uppercase tracking-wider text-[var(--c-text-muted)]">Питание</div>
                                <div className="text-[var(--c-navy)] font-medium text-sm md:text-base">
                                  {day.meals.map(m => m === 'З' ? 'Завтрак' : m === 'О' ? 'Обед' : 'Ужин').join(' + ')}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Hotel Modal */}
      <HotelModal 
        hotelKey={selectedHotel} 
        onClose={() => setSelectedHotel(null)} 
      />
      
      {/* Transport Modal */}
      <TransportModal 
        isOpen={showTransport} 
        onClose={() => setShowTransport(false)} 
      />
    </section>
  );
}

// Included/Not Included Section
function IncludedSection() {
  return (
    <section id="included" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="В стоимости" 
          title="Что включено" 
        />
        
        {/* Signature Experiences - Изюминки тура */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-8"
        >
          <div className="relative bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 rounded-sm border-2 border-[#D4AF37]/30 p-6 md:p-8 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-xl" />
            
            {/* Header */}
            <div className="relative flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#D4AF37]/15 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--c-navy)]">Изюминки тура</h3>
                <p className="text-sm text-[var(--c-text-muted)]">Уникальные впечатления, включённые в стоимость</p>
              </div>
            </div>
            
            {/* Signature cards grid */}
            <div className="relative grid sm:grid-cols-3 gap-4">
              {signatureExperiences.map((exp, idx) => {
                const Icon = exp.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/80 backdrop-blur-sm rounded-sm p-4 border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 hover:shadow-lg hover:shadow-[#D4AF37]/10 transition-all duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">{exp.emoji}</span>
                      <div className="min-w-0">
                        <h4 className="font-medium text-[var(--c-navy)] text-sm leading-tight">{exp.title}</h4>
                        <p className="text-xs text-[var(--c-text-muted)] mt-1 leading-relaxed">{exp.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
        
        {/* Also Included / Not Included Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Also Included */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#f8f9fa] p-6 rounded-sm border border-[var(--c-border)]"
          >
            <h3 className="flex items-center gap-2 text-base font-medium text-[var(--c-navy)] mb-4">
              <Check className="w-5 h-5 text-[var(--c-success)]" />
              Также включено
            </h3>
            <ul className="space-y-2.5">
              {alsoIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--c-text-2)]">
                  <Check className="w-4 h-4 text-[var(--c-success)] flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            
            {/* Питание детали */}
            <div className="mt-5 pt-4 border-t border-[var(--c-border)]">
              <div className="text-xs text-[var(--c-text-muted)] mb-1.5 uppercase tracking-wide font-medium">Питание</div>
              <p className="text-sm text-[var(--c-text-2)]">
                Полный пансион: завтраки, обеды, ужины. 
                <span className="text-[var(--c-navy)] font-medium"> Детское меню</span> во всех заведениях.
              </p>
            </div>
          </motion.div>
          
          {/* Not Included */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#f8f9fa] p-6 rounded-sm border border-[var(--c-border)]"
          >
            <h3 className="flex items-center gap-2 text-base font-medium text-[var(--c-navy)] mb-4">
              <X className="w-5 h-5 text-[var(--c-danger)]" />
              Не включено
            </h3>
            <ul className="space-y-2.5">
              {notIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--c-text-2)]">
                  <X className="w-4 h-4 text-[var(--c-danger)] flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            
            {/* Одноместное размещение */}
            <div className="mt-5 pt-4 border-t border-[var(--c-border)]">
              <div className="text-xs text-[var(--c-text-muted)] mb-1.5 uppercase tracking-wide font-medium">Одноместное размещение</div>
              <p className="text-sm text-[var(--c-text-2)]">
                Доплата <span className="text-[var(--c-navy)] font-medium">{childPricing.singleRoom}</span> за весь тур
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Upgrade Options Block */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-5 h-5 text-[var(--c-warning)]" />
            <h3 className="text-lg font-medium text-[var(--c-navy)]">Варианты апгрейда</h3>
            <div className="h-px flex-1 bg-[var(--c-border)]" />
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {upgradeOptions.map((option, idx) => {
              const Icon = option.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group bg-gradient-to-br from-[#f8f9fa] to-white p-5 rounded-sm border border-[var(--c-border)] hover:border-[var(--c-warning)]/40 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[var(--c-warning)]/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--c-warning)]/20 transition-colors">
                      <Icon className="w-5 h-5 text-[var(--c-warning)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[var(--c-navy)] text-sm">{option.title}</div>
                      <div className="text-[var(--c-warning)] font-semibold text-sm mt-0.5">{option.price}</div>
                      <div className="text-xs text-[var(--c-text-muted)] mt-1 line-clamp-2">{option.description}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          <p className="text-center text-sm text-[var(--c-text-muted)] mt-6">
            Для оформления апгрейда укажите пожелания в заявке или свяжитесь с менеджером
          </p>
        </div>
      </div>
    </section>
  );
}

// Guide Section
function GuideSection() {
  return (
    <section id="guide" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Команда" 
          title="Ваш гид" 
        />
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-sm border border-[var(--c-border)] overflow-hidden">
            {/* Top Section: Photo + Personal Quote */}
            <div className="flex flex-col md:flex-row">
              {/* Photo */}
              <div className="flex-shrink-0 md:w-[200px]">
                <div className="relative aspect-square md:h-full">
                  <Image
                    src={guide.photo}
                    alt={guide.name}
                    fill
                    loading="lazy"
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>
              
              {/* Personal Quote */}
              <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-[var(--c-navy)]">{guide.name}</h3>
                  <p className="text-[var(--c-warning)] text-sm font-medium">{guide.role} • {guide.experience}</p>
                </div>
                
                <blockquote className="relative">
                  <Quote className="absolute -top-2 -left-1 w-8 h-8 text-[var(--c-warning)]/20" />
                  <p className="text-[var(--c-text-2)] italic pl-6 text-[15px] leading-relaxed">
                    {guide.personalQuote}
                  </p>
                </blockquote>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="grid grid-cols-3 border-t border-[var(--c-border)]">
              {guide.stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className={`text-center py-4 ${idx < 2 ? 'border-r border-[var(--c-border)]' : ''}`}
                >
                  <div className="text-2xl font-semibold text-[var(--c-navy)]">{stat.value}</div>
                  <div className="text-xs text-[var(--c-text-muted)]">{stat.label}</div>
                </div>
              ))}
            </div>
            
            {/* Details */}
            <div className="p-5 md:p-6 bg-[#f8f9fa] border-t border-[var(--c-border)]">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[var(--c-text-muted)] text-xs uppercase tracking-wide">Сертификаты</span>
                  <ul className="mt-1 space-y-1">
                    {guide.certificates.map((cert, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[var(--c-text-2)]">
                        <Check className="w-3.5 h-3.5 text-[var(--c-success)]" />
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-[var(--c-text-muted)] text-xs uppercase tracking-wide">Важно знать</span>
                  <p className="mt-1 text-[var(--c-text-2)]">{guide.fact}</p>
                  <p className="mt-2 text-[var(--c-text-muted)] text-xs">
                    Языки: {guide.languages.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Safety Section
function SafetySection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white relative overflow-hidden">
      
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 relative z-10">
        <SectionHeader 
          label="Безопасность" 
          title="Мы заботимся о каждом"
          subtitle="Ваша безопасность — наш приоритет"
        />
        
        {/* Founder Quote */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-10"
        >
          <div className="bg-[#FDFBF9] rounded-sm border border-[var(--c-border)] p-5 md:p-6">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-sm bg-[var(--c-primary)]/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-[var(--c-primary)]" />
                </div>
              </div>
              <div>
                <blockquote className="text-[var(--c-text-2)] italic text-[15px] leading-relaxed mb-2">
                  «Я сам отец двоих детей. Каждый маршрут я сначала прохожу со своей семьёй. Если моим детям что-то не подходит — значит, это не подойдёт и вашим.»
                </blockquote>
                <cite className="text-sm text-[var(--c-text-muted)] not-italic">
                  — Алексей Сахаров, основатель SakhTravel
                </cite>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Safety Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {safetyFeatures.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-[#FDFBF9] p-5 rounded-sm border border-[var(--c-border)] text-center 
                         hover:border-[var(--c-border-strong)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] 
                         hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[var(--c-primary)]/10 rounded-sm flex items-center justify-center mx-auto mb-3
                             group-hover:bg-[var(--c-primary)]/15 group-hover:scale-105 transition-all duration-300">
                <item.icon className="w-6 h-6 text-[var(--c-primary)]" />
              </div>
              <h4 className="font-medium text-[var(--c-navy)] text-sm mb-1">{item.title}</h4>
              <p className="text-xs text-[var(--c-text-2)]">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Physical Requirements Section
function RequirementsSection() {
  const honestPoints = [
    { icon: Compass, text: 'Семейное приключение, не пляжный отдых — показываем настоящий Сахалин' },
    { icon: Cloud, text: 'Погода может менять планы — у нас всегда есть Plan B с не менее интересными активностями' },
    { icon: TreePine, text: 'Идём туда, где нет толп — только ваша семья, океан и природа' },
  ];

  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Самодиагностика" 
          title="Подходит ли вам этот тур?" 
        />
        <div className="max-w-3xl mx-auto">
          {/* Difficulty Scale with dots */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[var(--c-text-2)] text-sm font-medium">Сложность:</span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`w-4 h-4 rounded-full transition-colors ${
                      level <= physicalRequirements.level
                        ? 'bg-[var(--c-warning)]'
                        : 'bg-stone-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[var(--c-text-2)] text-sm">
                ({physicalRequirements.level}/5) — лёгкая
              </span>
            </div>
            <p className="text-[var(--c-text-muted)] text-xs">
              Подходит для любого уровня физической подготовки
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Suitable */}
            <div className="bg-[var(--c-success)]/10 p-5 rounded-sm border border-[var(--c-success)]/20">
              <h3 className="flex items-center gap-2 font-medium text-[var(--c-success)] mb-3">
                <Check className="w-5 h-5" />
                Тур подходит для:
              </h3>
              <ul className="space-y-2">
                {physicalRequirements.suitable.map((item, idx) => (
                  <li key={idx} className="text-[var(--c-text-2)] text-sm flex items-start gap-2">
                    <span className="text-[var(--c-success)] mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Not Suitable */}
            <div className="bg-[var(--c-danger)]/10 p-5 rounded-sm border border-[var(--c-danger)]/20">
              <h3 className="flex items-center gap-2 font-medium text-[var(--c-danger)] mb-3">
                <X className="w-5 h-5" />
                Тур НЕ подходит для:
              </h3>
              <ul className="space-y-2">
                {physicalRequirements.notSuitable.map((item, idx) => (
                  <li key={idx} className="text-[var(--c-text-2)] text-sm flex items-start gap-2">
                    <span className="text-[var(--c-danger)] mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Honest Positioning - integrated */}
          <div className="bg-white border border-[var(--c-warning)]/30 rounded-sm p-5 md:p-6">
            <h3 className="flex items-center gap-2 font-medium text-[var(--c-navy)] mb-4">
              <Info className="w-5 h-5 text-[var(--c-warning)]" />
              Честное позиционирование
            </h3>
            <div className="space-y-3">
              {honestPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[var(--c-warning)]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <point.icon className="w-4 h-4 text-[var(--c-warning)]" />
                  </div>
                  <p className="text-[var(--c-text-2)] text-sm pt-1">{point.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Packing List Section
function PackingListSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Сборы" 
          title="Что взять с собой"
          subtitle="Простой чеклист для сборов"
        />
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Required */}
          <div className="bg-[#f8f9fa] p-6 rounded-sm border border-[var(--c-border)]">
            <h3 className="flex items-center gap-2 text-lg font-medium text-[var(--c-navy)] mb-4">
              <Backpack className="w-5 h-5 text-[var(--c-secondary)]" />
              Обязательно возьмите
            </h3>
            <ul className="space-y-3">
              {packingRequired.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-[var(--c-text-2)]">
                  <item.icon className="w-4 h-4 text-[var(--c-text-muted)] flex-shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Provided */}
          <div className="bg-[var(--c-primary)] p-6 rounded-sm">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white mb-4">
              <Check className="w-5 h-5 text-[var(--c-warning)]" />
              Мы предоставляем
            </h3>
            <ul className="space-y-3">
              {packingProvided.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-white/80">
                  <Check className="w-4 h-4 text-[var(--c-warning)] flex-shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// Dates & Booking Section
function DatesSection() {
  return (
    <section id="dates" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[var(--c-primary)]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Бронирование" 
          title="Даты и цены"
          subtitle="Выберите удобную дату"
          light
        />
        
        <div className="max-w-3xl mx-auto">
          {/* Children & Family Pricing Info */}
          <div className="bg-white/10 backdrop-blur-sm rounded-sm border border-white/20 p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Baby className="w-4 h-4 text-[var(--c-warning)]" />
              <span className="text-white font-medium text-sm">Семейные условия</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-[var(--c-warning)] text-xl font-bold">{childPricing.discount}</div>
                <div className="text-white/70 text-xs">скидка детям до {childPricing.ageLimit}</div>
              </div>
              <div className="text-center">
                <div className="text-[var(--c-warning)] text-xl font-bold">{childPricing.familyOffer}</div>
                <div className="text-white/70 text-xs">семейный тариф от 4 чел.</div>
              </div>
              <div className="text-center">
                <div className="text-white text-xl font-bold">0-5 лет</div>
                <div className="text-white/70 text-xs">бесплатно (без места)</div>
              </div>
              <div className="text-center">
                <div className="text-white text-xl font-bold">6+</div>
                <div className="text-white/70 text-xs">мин. возраст участника</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-sm overflow-hidden shadow-lg">
            <table className="w-full">
              <thead className="bg-[#f8f9fa] text-[var(--c-navy)]">
                <tr>
                  <th className="p-4 text-left text-sm font-medium">Даты</th>
                  <th className="p-4 text-center text-sm font-medium hidden sm:table-cell">Цена</th>
                  <th className="p-4 text-center text-sm font-medium">Места</th>
                  <th className="p-4 text-right text-sm font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {tourDates.map((date, idx) => (
                  <tr key={idx} className="border-t border-[var(--c-border)]">
                    <td className="p-4">
                      <div className="font-medium text-[var(--c-navy)]">{date.start} — {date.end}</div>
                      <div className="text-sm text-[var(--c-text-2)] sm:hidden">
                        {date.price.toLocaleString('ru-RU')} ₽
                      </div>
                    </td>
                    <td className="p-4 text-center hidden sm:table-cell">
                      <span className="text-[var(--c-navy)] font-medium">
                        {date.price.toLocaleString('ru-RU')} <span className="text-[var(--c-warning)]">₽</span>
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {date.status === 'soldout' ? (
                        <span className="text-[var(--c-danger)] text-sm font-medium">Мест нет</span>
                      ) : date.spots <= 3 ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[var(--c-warning)]"></span>
                          <span className="text-[var(--c-warning)] text-sm font-medium tracking-wide">
                            {date.spots} {date.spots === 1 ? 'место' : date.spots <= 4 ? 'места' : 'мест'}
                          </span>
                        </span>
                      ) : (
                        <span className="text-[var(--c-text-2)] text-sm">{date.spots} мест</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {date.status === 'soldout' ? (
                        <button className="text-[var(--c-text-muted)] text-sm px-4 py-2 rounded-sm border border-[var(--c-border)] cursor-not-allowed">
                          Sold out
                        </button>
                      ) : (
                        <a
                          href="#book"
                          className="bg-[var(--c-secondary)] hover:bg-[#A38858] text-white text-sm px-4 py-2 rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg inline-block"
                        >
                          Уточнить цену
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {/* Price note footer */}
            <div className="bg-[#f8f9fa] px-4 py-3 border-t border-[var(--c-border)]">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--c-text-muted)]">
                <span>Цена за 1 взрослого</span>
                <span className="text-[var(--c-success)]">• Дети до 12 лет: –15%</span>
                <span>• Одноместное: {childPricing.singleRoom}</span>
              </div>
              <p className="text-center text-xs text-[var(--c-text-muted)] mt-2 pt-2 border-t border-[var(--c-border)]/50">
                Ответим в течение 30 минут (Пн–Пт) · Зафиксируем места на 24 часа
              </p>
            </div>
          </div>
          
          <p className="text-center text-white/60 text-sm mt-4">
            Нет подходящей даты? <a href="#book" className="text-[var(--c-warning)] hover:underline">Оставьте заявку</a> — подберём индивидуальный тур
          </p>
        </div>
      </div>
    </section>
  );
}

// Reviews Section
function ReviewsSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Отзывы" 
          title="Что говорят участники"
          subtitle="Реальные истории наших гостей" 
        />
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#f8f9fa] p-6 rounded-sm border border-[var(--c-border)]"
            >
              {/* Header with photo */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-14 h-14 flex-shrink-0">
                  <Image
                    src={review.image}
                    alt={review.name}
                    fill
                    loading="lazy"
                    sizes="56px"
                    className="object-cover rounded-full"
                  />
                  <div className="absolute inset-0 rounded-full ring-2 ring-[var(--c-secondary)]/30" />
                </div>
                <div>
                  <div className="font-medium text-[var(--c-navy)]">{review.name}</div>
                  <div className="text-sm text-[var(--c-text-2)]">{review.children}</div>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <blockquote className="text-[var(--c-text-2)] mb-3 italic">
                «{review.text}»
              </blockquote>
              
              <div className="text-xs text-[var(--c-secondary)]">
                {review.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section - Synced with main page style
function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (faqRef.current && !faqRef.current.contains(event.target as Node)) {
        setOpenIdx(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section id="faq" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Вопросы" 
          title="Частые вопросы" 
        />
        <div ref={faqRef} className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-white rounded-sm border transition-all duration-300 ${
                openIdx === idx 
                  ? 'border-[var(--c-secondary)] shadow-md' 
                  : 'border-[var(--c-border)] hover:border-[var(--c-border-strong)]'
              }`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-4 text-left"
              >
                <span className="text-[var(--c-navy)] font-medium pr-4">{faq.question}</span>
                <div className={`w-6 h-6 rounded-sm flex items-center justify-center flex-shrink-0 transition-colors ${
                  openIdx === idx ? 'bg-[var(--c-secondary)]' : 'bg-[var(--c-border)]'
                }`}>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                    openIdx === idx ? 'rotate-180 text-white' : 'text-[var(--c-text-muted)]'
                  }`} />
                </div>
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 text-[var(--c-text-2)]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Weather Widget Section - Premium Design v2.0
function WeatherSection() {
  // Extended weather data with September, water temp, daylight hours
  const weatherData = [
    { 
      month: 'Июнь', shortMonth: 'Июн', tempMin: 8, tempMax: 17, avgTemp: 13, 
      waterTemp: 10, daylight: 18, rain: 7, sun: 15, 
      icon: '🌤️', description: 'Начало сезона — прохладные утра, длинные дни',
      moscowDiff: -8, bestFor: ['hiking', 'photo']
    },
    { 
      month: 'Июль', shortMonth: 'Июл', tempMin: 12, tempMax: 21, avgTemp: 17, 
      waterTemp: 14, daylight: 17, rain: 9, sun: 17, 
      icon: '☀️', description: 'Пик сезона — тепло, идеально для семей',
      moscowDiff: -6, bestFor: ['family', 'beach']
    },
    { 
      month: 'Август', shortMonth: 'Авг', tempMin: 13, tempMax: 21, avgTemp: 17, 
      waterTemp: 17, daylight: 15, rain: 10, sun: 16, 
      icon: '🌤️', description: 'Самая тёплая вода, начало сезона китов',
      moscowDiff: -5, bestFor: ['whales', 'swimming']
    },
    { 
      month: 'Сентябрь', shortMonth: 'Сен', tempMin: 9, tempMax: 17, avgTemp: 13, 
      waterTemp: 15, daylight: 13, rain: 8, sun: 14, 
      icon: '🍂', description: 'Золотая осень, багряные краски, меньше туристов',
      moscowDiff: -4, bestFor: ['photo', 'whales']
    }
  ];
  
  const [selectedMonth, setSelectedMonth] = useState(1); // July by default
  const [expandedPacking, setExpandedPacking] = useState(false);
  
  const current = weatherData[selectedMonth];
  
  // SVG Chart dimensions - increased for better mobile view
  const chartWidth = 400;
  const chartHeight = 200;
  const padding = { top: 25, right: 40, bottom: 40, left: 45 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;
  
  // Scale helpers
  const tempMinScale = 0;
  const tempMaxScale = 25;
  const xScale = (idx: number) => padding.left + (idx / (weatherData.length - 1)) * innerWidth;
  const yScale = (temp: number) => padding.top + innerHeight - ((temp - tempMinScale) / (tempMaxScale - tempMinScale)) * innerHeight;
  
  // Create smooth curve paths using bezier
  const createSmoothPath = (data: number[]) => {
    if (data.length < 2) return '';
    let path = `M ${xScale(0)} ${yScale(data[0])}`;
    for (let i = 1; i < data.length; i++) {
      const x0 = xScale(i - 1);
      const x1 = xScale(i);
      const y0 = yScale(data[i - 1]);
      const y1 = yScale(data[i]);
      const cpx = (x0 + x1) / 2;
      path += ` C ${cpx} ${y0}, ${cpx} ${y1}, ${x1} ${y1}`;
    }
    return path;
  };
  
  const maxTempPath = createSmoothPath(weatherData.map(d => d.tempMax));
  const minTempPath = createSmoothPath(weatherData.map(d => d.tempMin));
  const waterTempPath = createSmoothPath(weatherData.map(d => d.waterTemp));
  
  // Area fill path
  const areaPath = `
    ${weatherData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d.tempMax)}`).join(' ')}
    ${weatherData.map((_, i) => `L ${xScale(weatherData.length - 1 - i)} ${yScale(weatherData[weatherData.length - 1 - i].tempMin)}`).join(' ')}
    Z
  `;
  
  // Packing checklist categories
  const packingCategories = [
    {
      title: 'Верхняя одежда',
      items: ['Ветровка с капюшоном', 'Флисовая кофта', 'Лёгкий пуховик (вечера)', 'Дождевик']
    },
    {
      title: 'Обувь',
      items: ['Треккинговые ботинки', 'Кроссовки', 'Сандалии/шлёпанцы']
    },
    {
      title: 'Аксессуары',
      items: ['Солнцезащитные очки', 'Головной убор', 'Перчатки (треккинг)', 'Бафф/шарф']
    },
    {
      title: 'Защита',
      items: ['Солнцезащитный крем SPF 50+', 'Репеллент от комаров', 'Гигиеническая помада']
    }
  ];
  
  return (
    <section className="pt-16 md:pt-20 lg:pt-24 pb-20 md:pb-24 lg:pb-32 bg-gradient-to-b from-[#f8f9fa] to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--c-border)] to-transparent" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-[var(--c-warning)]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 relative">
        <SectionHeader 
          label="Климат" 
          title="Когда лучше ехать на Сахалин"
          subtitle="Данные WeatherSpark • Южно-Сахалинск"
        />
        
        {/* Main content grid */}
        <div className="max-w-5xl mx-auto">
          
          {/* Month Selector - Clean Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {weatherData.map((month, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedMonth(idx)}
                  className={`px-5 md:px-6 py-2.5 md:py-3 rounded-sm text-sm md:text-base font-medium transition-all duration-300 ${
                    selectedMonth === idx
                      ? 'bg-[var(--c-navy)] text-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                      : 'bg-white border border-[var(--c-border)] text-[var(--c-text-2)] hover:border-[var(--c-navy)]/40'
                  }`}
                >
                  {month.month}
                </button>
              ))}
            </div>
          </motion.div>
          
          {/* Two-column layout: Chart + Weather Card */}
          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            
            {/* Temperature Chart - Premium Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-sm border border-[var(--c-border)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden"
            >
              {/* Chart Header */}
              <div className="px-6 py-4 border-b border-[var(--c-border)] bg-gradient-to-r from-[var(--c-navy)]/[0.02] to-transparent flex items-center justify-between min-h-[60px]">
                <h3 className="text-base font-semibold text-[var(--c-navy)] flex items-center gap-2">
                  <ThermometerSun className="w-4 h-4 text-[var(--c-warning)]" />
                  Температура воздуха и воды
                </h3>
                <span className="text-2xl">🌡️</span>
              </div>
              
              <div className="p-4 md:p-6">
                <div className="flex justify-center">
                  <svg 
                    viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                    className="w-full max-w-[400px]"
                    style={{ overflow: 'visible' }}
                  >
                    <defs>
                      <linearGradient id="tempGradientPremium" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B4A4A" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#30495E" stopOpacity="0.15" />
                      </linearGradient>
                      <linearGradient id="waterGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3D6B5C" />
                        <stop offset="100%" stopColor="#3D6B5C" />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Grid lines */}
                    {[0, 5, 10, 15, 20, 25].map((temp) => (
                      <g key={temp}>
                        <line
                          x1={padding.left}
                          y1={yScale(temp)}
                          x2={chartWidth - padding.right}
                          y2={yScale(temp)}
                          stroke={temp === 0 ? '#d1d5db' : '#f3f4f6'}
                          strokeWidth={temp === 0 ? 1 : 1}
                        />
                        <text
                          x={padding.left - 10}
                          y={yScale(temp)}
                          textAnchor="end"
                          dominantBaseline="middle"
                          className="text-[10px] fill-[var(--c-text-muted)]"
                        >
                          {temp}°
                        </text>
                      </g>
                    ))}
                    
                    {/* Temperature area fill */}
                    <path d={areaPath} fill="url(#tempGradientPremium)" />
                    
                    {/* Water temperature line */}
                    <path
                      d={waterTempPath}
                      fill="none"
                      stroke="url(#waterGradient)"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="6,4"
                      opacity={0.8}
                    />
                    
                    {/* Max temperature line */}
                    <path
                      d={maxTempPath}
                      fill="none"
                      stroke="#8B4A4A"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    
                    {/* Min temperature line */}
                    <path
                      d={minTempPath}
                      fill="none"
                      stroke="#30495E"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    
                    {/* Data points */}
                    {weatherData.map((d, i) => (
                      <g key={i}>
                        {/* Selection indicator */}
                        {selectedMonth === i && (
                          <line
                            x1={xScale(i)}
                            y1={padding.top}
                            x2={xScale(i)}
                            y2={chartHeight - padding.bottom}
                            stroke="var(--c-warning)"
                            strokeWidth={1}
                            strokeDasharray="4,4"
                            opacity={0.5}
                          />
                        )}
                        
                        {/* Max point */}
                        <circle
                          cx={xScale(i)}
                          cy={yScale(d.tempMax)}
                          r={selectedMonth === i ? 6 : 4}
                          fill="#8B4A4A"
                          stroke="white"
                          strokeWidth={2}
                          filter={selectedMonth === i ? 'url(#glow)' : undefined}
                          className="transition-all duration-300"
                        />
                        
                        {/* Min point */}
                        <circle
                          cx={xScale(i)}
                          cy={yScale(d.tempMin)}
                          r={selectedMonth === i ? 6 : 4}
                          fill="#30495E"
                          stroke="white"
                          strokeWidth={2}
                          filter={selectedMonth === i ? 'url(#glow)' : undefined}
                          className="transition-all duration-300"
                        />
                        
                        {/* Water temp point */}
                        <circle
                          cx={xScale(i)}
                          cy={yScale(d.waterTemp)}
                          r={selectedMonth === i ? 5 : 3}
                          fill="#3D6B5C"
                          stroke="white"
                          strokeWidth={1.5}
                          className="transition-all duration-300"
                        />
                        
                        {/* Month label */}
                        <text
                          x={xScale(i)}
                          y={chartHeight - 12}
                          textAnchor="middle"
                          className={`text-[11px] font-medium transition-colors ${
                            selectedMonth === i 
                              ? 'fill-[var(--c-navy)] font-semibold' 
                              : 'fill-[var(--c-text-muted)]'
                          }`}
                        >
                          {d.shortMonth}
                        </text>
                        
                        {/* Clickable area */}
                        <rect
                          x={xScale(i) - 35}
                          y={padding.top - 10}
                          width={70}
                          height={innerHeight + padding.bottom + 20}
                          fill="transparent"
                          className="cursor-pointer"
                          onClick={() => setSelectedMonth(i)}
                        />
                      </g>
                    ))}
                  </svg>
                </div>
                
                {/* Legend */}
                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-[#8B4A4A] rounded-full" />
                    <span className="text-[var(--c-text-muted)]">Макс.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-[#30495E] rounded-full" />
                    <span className="text-[var(--c-text-muted)]">Мин.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-[#3D6B5C] rounded-full" style={{ borderBottom: '2px dashed #3D6B5C', height: 0 }} />
                    <span className="text-[var(--c-text-muted)]">Вода</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Weather Detail Card */}
            <motion.div
              key={selectedMonth}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-sm border border-[var(--c-border)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden"
            >
              {/* Card Header */}
              <div className="px-6 py-4 border-b border-[var(--c-border)] bg-gradient-to-r from-[var(--c-warning)]/[0.05] to-transparent flex items-center justify-between min-h-[60px]">
                <h3 className="text-base font-semibold text-[var(--c-navy)]">{current.month}</h3>
                <span className="text-2xl">{current.icon}</span>
              </div>
              
              <div className="p-6">
                {/* Temperature display */}
                <div className="text-center mb-6">
                  <div className="text-4xl font-light text-[var(--c-navy)] tracking-tight">
                    <span className="text-[#8B4A4A]">{current.tempMax}°</span>
                    <span className="text-[var(--c-text-muted)] mx-2">/</span>
                    <span className="text-[#30495E]">{current.tempMin}°</span>
                  </div>
                  <p className="text-sm text-[var(--c-text-muted)] mt-1">
                    На {Math.abs(current.moscowDiff)}°C прохладнее Москвы
                  </p>
                </div>
                
                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-[var(--c-bg)] rounded-sm p-4 text-center">
                    <Waves className="w-5 h-5 text-cyan-500 mx-auto mb-2" />
                    <div className="text-xl font-semibold text-[var(--c-navy)]">{current.waterTemp}°C</div>
                    <div className="text-xs text-[var(--c-text-muted)]">Вода в океане</div>
                  </div>
                  <div className="bg-[var(--c-bg)] rounded-sm p-4 text-center">
                    <Sunrise className="w-5 h-5 text-[var(--c-warning)] mx-auto mb-2" />
                    <div className="text-xl font-semibold text-[var(--c-navy)]">{current.daylight}ч</div>
                    <div className="text-xs text-[var(--c-text-muted)]">Световой день</div>
                  </div>
                  <div className="bg-[var(--c-bg)] rounded-sm p-4 text-center">
                    <Sun className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                    <div className="text-xl font-semibold text-[var(--c-navy)]">{current.sun}</div>
                    <div className="text-xs text-[var(--c-text-muted)]">Солнечных дней</div>
                  </div>
                  <div className="bg-[var(--c-bg)] rounded-sm p-4 text-center">
                    <CloudRain className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                    <div className="text-xl font-semibold text-[var(--c-navy)]">{current.rain}</div>
                    <div className="text-xs text-[var(--c-text-muted)]">Дождливых дней</div>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-sm text-[var(--c-text-2)] text-center leading-relaxed">
                  {current.description}
                </p>
              </div>
            </motion.div>
          </div>
          
          {/* Plan B Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[var(--c-navy)] to-[#3d5a73] rounded-sm p-6 md:p-8 mb-10 relative overflow-hidden"
          >
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-10 w-20 h-20 bg-white/5 rounded-full translate-y-1/2" />
            
            <div className="relative flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
                <CloudSun className="w-7 h-7 text-[var(--c-warning)]" />
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-lg font-semibold text-white mb-1">
                  У нас всегда есть План Б
                </h4>
                <p className="text-white/70 text-sm leading-relaxed max-w-xl">
                  Погода на острове переменчива — туман, дождь или сильный ветер могут внести коррективы. 
                  Мы заранее продумываем альтернативные маршруты, чтобы вы увидели максимум в любую погоду.
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Packing Checklist - Expandable */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-sm border border-[var(--c-border)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] overflow-hidden"
          >
            <button 
              onClick={() => setExpandedPacking(!expandedPacking)}
              className="w-full px-6 py-5 flex items-center justify-between hover:bg-[var(--c-bg)]/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--c-warning)]/10 rounded-full flex items-center justify-center">
                  <Shirt className="w-5 h-5 text-[var(--c-warning)]" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-[var(--c-navy)]">Что взять с собой</h4>
                  <p className="text-sm text-[var(--c-text-muted)]">Рекомендации по упаковке для {current.month.toLowerCase()}а</p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-[var(--c-text-muted)] transition-transform duration-300 ${expandedPacking ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {expandedPacking && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 border-t border-[var(--c-border)]">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
                      {packingCategories.map((category, idx) => (
                        <div key={idx}>
                          <h5 className="text-sm font-semibold text-[var(--c-navy)] mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[var(--c-warning)] rounded-full" />
                            {category.title}
                          </h5>
                          <ul className="space-y-2">
                            {category.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-2 text-sm text-[var(--c-text-2)]">
                                <Check className="w-4 h-4 text-[var(--c-success)] flex-shrink-0 mt-0.5" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* Data source */}
          <p className="text-center text-xs text-[var(--c-text-muted)] mt-6">
            Источник данных: <a href="https://ru.weatherspark.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-[var(--c-primary)] transition-colors">WeatherSpark</a> • Климатические нормы для Южно-Сахалинска
          </p>
        </div>
      </div>
    </section>
  );
}

// Similar Tours Section
function SimilarToursSection() {
  return (
    <section className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <SectionHeader 
          label="Похожие" 
          title="Вам также понравится" 
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {similarTours.map((tour, idx) => (
            <Link key={idx} href={tour.slug} className="group">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-sm overflow-hidden border border-[var(--c-border)] hover:border-[var(--c-border-strong)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-[400ms] ease-out hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-110"
                  />
                  {/* Age badge */}
                  <div className="absolute top-3 left-3 bg-[var(--c-success)]/90 backdrop-blur-sm text-white px-2 py-1 rounded-sm text-xs font-medium">
                    6+
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-[var(--c-navy)] group-hover:text-[var(--c-secondary)] transition-colors mb-2">
                    {tour.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--c-text-2)]">{tour.duration}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="h-px w-4 bg-[var(--c-warning)]/40" />
                      <span className="text-[var(--c-navy)] font-semibold">
                        {tour.price.toLocaleString('ru-RU')} <span className="text-[var(--c-warning)]">₽</span>
                      </span>
                      <span className="h-px w-4 bg-[var(--c-warning)]/40" />
                    </div>
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// Sticky CTA Bar
function StickyCTABar({ 
  isSaved, 
  onSaveClick 
}: { 
  isSaved: boolean; 
  onSaveClick: () => void;
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-[var(--c-border)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] z-40"
        >
          {/* Mobile Layout */}
          <div className="flex items-center justify-between p-4 md:hidden">
            <div className="flex items-center gap-3">
              <MicroConversionButtons 
                variant="sticky" 
                isSaved={isSaved} 
                onSaveClick={onSaveClick} 
              />
              <div>
                <div className="text-lg font-semibold text-[var(--c-navy)]">
                  {tourData.price.toLocaleString('ru-RU')} <span className="text-[var(--c-warning)]">₽</span>
                </div>
                <div className="text-xs text-[var(--c-text-2)]">{tourData.duration}</div>
              </div>
            </div>
            <a
              href="#dates"
              className="bg-[var(--c-secondary)] hover:bg-[#A38858] text-white px-5 py-2.5 rounded-sm font-medium transition-all duration-300"
            >
              Забронировать
            </a>
          </div>
          
          {/* Desktop Layout */}
          <div className="hidden md:block">
            <div className="max-w-[1280px] mx-auto px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <h3 className="font-heading text-lg font-semibold text-[var(--c-navy)]">{tourData.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-[var(--c-text-2)]">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {tourData.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      {tourData.groupSize}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Micro-conversion buttons */}
                  <MicroConversionButtons 
                    variant="sticky" 
                    isSaved={isSaved} 
                    onSaveClick={onSaveClick} 
                  />
                  
                  <div className="h-8 w-px bg-[var(--c-border)]" />
                  
                  <div className="text-right">
                    <div className="text-xl font-semibold text-[var(--c-navy)]">
                      {tourData.price.toLocaleString('ru-RU')} <span className="text-[var(--c-warning)]">₽</span>
                    </div>
                    <div className="text-xs text-[var(--c-text-muted)]">за человека</div>
                  </div>
                  <a
                    href="#dates"
                    className="bg-[var(--c-secondary)] hover:bg-[#A38858] text-white px-6 py-3 rounded-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                  >
                    Уточнить наличие и цену
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ===== MAIN PAGE =====
export default function TourPage() {
  const [isSaved, setIsSaved] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('savedTour');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.tourId === 'pervoe-znakomstvo') {
          setIsSaved(true);
        }
      } catch {
        // Invalid data
      }
    }
  }, []);

  const handleSaveClick = () => {
    if (isSaved) {
      // Already saved - show modal with success state
      setShowSaveModal(true);
    } else {
      setShowSaveModal(true);
    }
  };

  const handleSave = (email: string) => {
    setIsSaved(true);
    // Keep modal open to show success state
  };

  return (
    <>
      <Header />
      <TourProgressIndicator 
        sections={[
          { id: 'overview', label: 'Обзор' },
          { id: 'gallery', label: 'Галерея' },
          { id: 'program', label: 'Программа' },
          { id: 'included', label: 'Что включено' },
          { id: 'guide', label: 'Гид' },
          { id: 'dates', label: 'Даты и цены' },
          { id: 'faq', label: 'Вопросы' },
        ]}
      />
      <PageNavigation />
      <Breadcrumbs />
      <main>
        <HeroSection isSaved={isSaved} onSaveClick={handleSaveClick} />
        <QuickFactsBar />
        <HighlightsSection />
        <RequirementsSection />
        <PhotoGallerySection />
        <RouteMapSection />
        <ProgramSection />
        <IncludedSection />
        <GuideSection />
        <SafetySection />
        <PackingListSection />
        <DatesSection />
        <WeatherSection />
        <ReviewsSection />
        <FAQSection />
        <SimilarToursSection />
        <StickyCTABar isSaved={isSaved} onSaveClick={handleSaveClick} />
      </main>
      <Footer />
      
      {/* Save Tour Modal */}
      <SaveTourModal 
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleSave}
        isSaved={isSaved}
      />
    </>
  );
}
