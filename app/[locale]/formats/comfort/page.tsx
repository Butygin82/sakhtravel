'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check, X, ChevronDown, ChevronUp, Star, MapPin, Clock, Users, Calendar, Filter,
  Sparkles, Shield, MessageCircle, Phone, RefreshCw, CreditCard, Headphones, ChevronRight,
  Mountain, Waves, Flame, Compass, BadgeCheck, TrendingUp, Mail, Award, ThumbsUp, Heart,
  Target, AlertCircle, Quote
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Breadcrumbs from '@/components/breadcrumbs';
import {
  comfortTours, comfortReviews, comfortFAQ,
  ISLAND_LABELS, BADGE_LABELS, DIFFICULTY_LABELS,
  DURATION_RANGES, SORT_OPTIONS,
  formatPrice, getIslandLabels,
  type ComfortTour
} from '@/lib/comfort-tours-data';

// ============ КОМПОНЕНТ СЧЁТЧИКА С АНИМАЦИЕЙ ============
function AnimatedNumber({ value, suffix = '', isDecimal = false, colorClass = 'text-stone-800' }: { 
  value: number; 
  suffix?: string; 
  isDecimal?: boolean;
  colorClass?: string;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  
  React.useEffect(() => {
    if (!inView) return;
    
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    const increment = value / totalFrames;
    
    let current = 0;
    let frame = 0;
    
    const timer = setInterval(() => {
      frame++;
      current += increment;
      
      if (frame >= totalFrames) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, frameRate);
    
    return () => clearInterval(timer);
  }, [inView, value]);
  
  const formattedValue = isDecimal 
    ? displayValue.toFixed(1) 
    : Math.floor(displayValue).toLocaleString('ru-RU').replace(/\s/g, ' ');
  
  return (
    <span 
      ref={ref} 
      className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-none ${colorClass}`}
    >
      {formattedValue}{suffix}
    </span>
  );
}

// ============ ТРАСТ-БАР #2: СОЦИАЛЬНАЯ СТАТИСТИКА ============
function StatsSection() {
  return (
    <section className="py-10 md:py-12" style={{ background: 'var(--c-bg)' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center mb-8">
          {/* Рейтинг */}
          <div className="flex flex-col items-center p-4 rounded-lg" style={{ background: 'var(--c-surface)' }}>
            <div className="flex mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-4 h-4" style={{ fill: 'var(--c-warning)', color: 'var(--c-warning)' }} />
              ))}
            </div>
            <AnimatedNumber value={4.9} suffix="/5" isDecimal colorClass="text-[var(--c-warning)]" />
            <span className="text-sm font-medium mt-2" style={{ color: 'var(--c-text)' }}>средний рейтинг наших туров</span>
            <a 
              href="#reviews-block" 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#reviews-block')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-sm font-medium mt-2 hover:underline transition-all"
              style={{ color: 'var(--c-primary)' }}
            >
              Читать все 256 отзывов
            </a>
          </div>
          
          {/* Путешественники */}
          <div className="flex flex-col items-center p-4 rounded-lg" style={{ background: 'var(--c-surface)' }}>
            <Users className="w-6 h-6 mb-2" style={{ color: 'var(--c-primary)' }} />
            <AnimatedNumber value={1200} suffix="+" colorClass="text-[var(--c-text)]" />
            <span className="text-sm font-medium mt-2" style={{ color: 'var(--c-text)' }}>довольных путешественников</span>
            <span className="text-sm mt-1" style={{ color: 'var(--c-text-2)' }}>за 15 лет работы</span>
          </div>
          
          {/* Рекомендуют */}
          <div className="flex flex-col items-center p-4 rounded-lg" style={{ background: 'var(--c-surface)' }}>
            <ThumbsUp className="w-6 h-6 mb-2" style={{ color: 'var(--c-success)' }} />
            <AnimatedNumber value={98} suffix="%" colorClass="text-[var(--c-success)]" />
            <span className="text-sm font-medium mt-2" style={{ color: 'var(--c-text)' }}>рекомендуют нас друзьям</span>
          </div>
          
          {/* Возвращаются */}
          <div className="flex flex-col items-center p-4 rounded-lg" style={{ background: 'var(--c-surface)' }}>
            <Heart className="w-6 h-6 mb-2" style={{ color: 'var(--c-success)' }} />
            <AnimatedNumber value={87} suffix="%" colorClass="text-[var(--c-success)]" />
            <span className="text-sm font-medium mt-2" style={{ color: 'var(--c-text)' }}>клиентов возвращаются снова</span>
          </div>
        </div>
        
        {/* Цитата */}
        <div className="text-center">
          <p className="text-sm italic" style={{ color: 'var(--c-text-2)' }}>
            «Лучшее путешествие в моей жизни! Всё организовано идеально.» — Анна С., Москва
          </p>
        </div>
      </div>
    </section>
  );
}

// ============ УТП КАРТОЧКИ ============
const utpCards = [
  {
    icon: MapPin,
    title: 'Мы живём здесь',
    description: '15+ лет исследуем Сахалин и Курилы. Знаем каждую тропу, каждый закат, каждое место силы.'
  },
  {
    icon: Users,
    title: 'Персональный подход',
    description: 'Каждый маршрут создаём под вас. Не массовые группы — камерные путешествия до 12 человек.'
  },
  {
    icon: Shield,
    title: 'Надёжность',
    description: 'Официальный туроператор. Договор, страховка, гарантии. План Б на любую погоду.'
  },
  {
    icon: Headphones,
    title: '24/7 поддержка',
    description: 'Координатор на связи на всём маршруте. Решим любой вопрос за минуты.'
  }
];

// ============ ГИДЫ ============
const guides = [
  {
    name: 'Иван Петров',
    role: 'Гид-проводник',
    experience: '12 лет на Сахалине',
    tours: '200+ туров',
    quote: 'Сахалин — это не просто место на карте. Это энергия, которую нужно почувствовать.',
    image: '/experts/ivan-petrov.webp'
  },
  {
    name: 'Анна Смирнова',
    role: 'Гастрономический гид',
    experience: '8 лет опыта',
    tours: '150+ туров',
    quote: 'Еда — это история места. Через морепродукты Сахалина я рассказываю о культуре.',
    image: '/experts/anna-smirnova.webp'
  },
  {
    name: 'Сергей Николаев',
    role: 'Эксперт по рыбалке',
    experience: '15 лет на островах',
    tours: '180+ туров',
    quote: 'Каждая рыбалка — это история. Расскажу, где ловить и как насладиться процессом.',
    image: '/experts/sergey-nikolaev.webp'
  },
  {
    name: 'Екатерина Ли',
    role: 'Координатор туров',
    experience: '10 лет в туризме',
    tours: '300+ организованных туров',
    quote: 'Моя задача — чтобы вы думали только об эмоциях. Всю логистику беру на себя.',
    image: '/experts/ekaterina-li.webp'
  }
];

// ============ ГАРАНТИИ ============
const guarantees = [
  {
    icon: Shield,
    title: 'Финансовая защита',
    description: 'Работаем по договору. Все туры застрахованы. РТО 022173.'
  },
  {
    icon: Headphones,
    title: '24/7 поддержка',
    description: 'Координатор на связи на всём маршруте. Решим любой вопрос.'
  },
  {
    icon: Calendar,
    title: 'Гибкое бронирование',
    description: 'Возможность переноса дат. Предоплата всего 30%.'
  },
  {
    icon: CreditCard,
    title: 'Прозрачность цены',
    description: 'Без скрытых платежей. Знаете за что платите.'
  }
];

// ============ ПРОЦЕСС ============
const processSteps = [
  {
    step: 1,
    title: 'Оставляете заявку',
    description: 'Заполните форму или напишите в WhatsApp. Ответим за 30 минут.'
  },
  {
    step: 2,
    title: 'Обсуждаем детали',
    description: 'Узнаём ваши пожелания, даты, бюджет. Подбираем идеальный маршрут.'
  },
  {
    step: 3,
    title: 'Получаете программу',
    description: 'Присылаем детальную программу с расчётом за 24 часа.'
  },
  {
    step: 4,
    title: 'Путешествуете',
    description: 'Вносите предоплату 30% — и встречаем вас на Сахалине.'
  }
];

// ============ ЭМОЦИОНАЛЬНЫЕ ФИЛЬТРЫ ============
const emotionalFilters = [
  { id: 'volcanoes', icon: Flame, label: 'Вулканы', filter: 'iturup,kunashir' },
  { id: 'ocean', icon: Waves, label: 'Океан', filter: 'sakhalin' },
  { id: 'nature', icon: Mountain, label: 'Дикая природа', filter: 'shikotan' },
  { id: 'adventure', icon: Compass, label: 'Все туры', filter: 'all' }
];

// ============ КОМУ ПОДХОДИТ / НЕ ПОДОЙДЁТ ============
const suitableFor = [
  'Хотите природу без перегруза и экстрима',
  'Важны сервис и предсказуемость',
  'Цените логистику без сюрпризов',
  'Предпочитаете спокойный темп отдыха'
];

const notSuitableFor = [
  'Ищете «жёсткий трек» каждый день',
  'Готовы жить в спартанских условиях ради маршрута',
  'Хотите экстрим и адреналин'
];

// ============ МИНИ-КЕЙСЫ ============
const miniCases = [
  {
    title: 'Пара 40+, первый раз на Сахалине',
    subtitle: '7 дней, спокойный темп',
    image: '/gallery/panorama.webp',
    problem: 'Хотели увидеть главные красоты, но боялись физической нагрузки и непредсказуемости.',
    solution: 'Собрали маршрут Сахалин + мыс Великан + озеро Буссе. Отели 4*, комфортный транспорт, 1–2 активности в день.',
    result: 'Успели всё увидеть без спешки. Вернулись отдохнувшими, а не уставшими.',
    quote: 'Наконец-то отпуск, после которого не нужен отпуск!'
  },
  {
    title: 'Компания друзей, 4 человека',
    subtitle: 'Итуруп + Сахалин, 10 дней',
    image: '/gallery/volcano.webp',
    problem: 'Хотели вулканы, но переживали из-за погоды на Курилах.',
    solution: 'Заложили план Б: если непогода — активности на Сахалине. Гибкий график вылетов.',
    result: 'Погода подвела на один день, но мы просто перестроили маршрут без потерь.',
    quote: 'Ребята всё предусмотрели, мы вообще не нервничали.'
  }
];

// ============ FILTER STATE ============
interface Filters {
  islands: string[];
  duration: string | null;
  months: number[];
  budget: string | null;
  pace: string | null;
  groupFormat: string | null;
}

const initialFilters: Filters = {
  islands: [],
  duration: null,
  months: [],
  budget: null,
  pace: null,
  groupFormat: null
};

export default function ComfortPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Инициализация фильтров из URL
  const [filters, setFilters] = useState<Filters>(() => {
    const islands = searchParams?.get('islands')?.split(',').filter(Boolean) || [];
    const duration = searchParams?.get('duration') || null;
    return { ...initialFilters, islands, duration };
  });
  const [sortBy, setSortBy] = useState(() => searchParams?.get('sort') || 'recommended');
  const [visibleCount, setVisibleCount] = useState(6);
  const [formData, setFormData] = useState({ name: '', dates: '', people: '', contact: '', channel: 'whatsapp' });
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  
  // Сохранение фильтров в URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.islands.length > 0) params.set('islands', filters.islands.join(','));
    if (filters.duration) params.set('duration', filters.duration);
    if (sortBy !== 'recommended') params.set('sort', sortBy);
    
    const queryString = params.toString();
    const newUrl = queryString ? `?${queryString}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }, [filters, sortBy]);

  // Filter tours
  const filteredTours = useMemo(() => {
    let result = [...comfortTours];

    if (filters.islands.length > 0) {
      result = result.filter(tour =>
        filters.islands.some(island => tour.islands.includes(island as any))
      );
    }

    if (filters.duration) {
      const range = DURATION_RANGES.find(r => r.id === filters.duration);
      if (range) {
        result = result.filter(tour => tour.days >= range.min && tour.days <= range.max);
      }
    }

    // Sorting
    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => (a.priceFrom || 0) - (b.priceFrom || 0));
        break;
      case 'duration_desc':
        result.sort((a, b) => b.days - a.days);
        break;
      case 'popular':
        result.sort((a, b) => (b.badges.includes('hit') ? 1 : 0) - (a.badges.includes('hit') ? 1 : 0));
        break;
      default:
        result.sort((a, b) => {
          const aScore = (a.badges.includes('hit') ? 10 : 0) + (a.badges.includes('high_rating') ? 5 : 0);
          const bScore = (b.badges.includes('hit') ? 10 : 0) + (b.badges.includes('high_rating') ? 5 : 0);
          return bScore - aScore;
        });
    }

    return result;
  }, [filters, sortBy]);

  const hasActiveFilters = useMemo(() => {
    return filters.islands.length > 0 || filters.duration !== null;
  }, [filters]);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
    setVisibleCount(6);
  }, []);

  const toggleIsland = (island: string) => {
    setFilters(prev => ({
      ...prev,
      islands: prev.islands.includes(island)
        ? prev.islands.filter(i => i !== island)
        : [...prev.islands, island]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(resolve => setTimeout(resolve, 1000));
    setFormStatus('success');
    setTimeout(() => {
      setFormStatus('idle');
      setFormData({ name: '', dates: '', people: '', contact: '', channel: 'whatsapp' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-stone">
      <Header />

      <Breadcrumbs
        items={[
          { label: 'Форматы', href: '/#styles' },
          { label: 'Комфорт' }
        ]}
      />

      {/* ============ БЛОК 1: HERO (ПОЛНОЭКРАННЫЙ) ============ */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        {/* Видео фон */}
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/gallery/panorama.webp"
            className="w-full h-full object-cover"
          >
            <source src="/hero-video/sakhalin.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        </div>

        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="h1-premium text-white mb-6">
              Комфортные туры на Сахалин и Курилы —<br className="hidden md:block" /> без суеты и накладок
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Продуманный темп, отели 3–5★, трансферы и сопровождение. 
              Соберём маршрут под ваши даты и уровень комфорта — с запасным планом на погоду.
            </p>

            {/* Чипы с преимуществами */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8">
              {[
                'Темп: спокойный / средний',
                'Мини-группа или индивидуально',
                'Отели 3–5★ на выбор',
                'Логистика под ключ',
                'План Б на погоду',
                'Координатор на связи'
              ].map((chip, idx) => (
                <span key={idx} className="bg-white/15 backdrop-blur-sm text-white text-xs md:text-sm px-3 py-1.5 rounded-full border border-white/20">
                  {chip}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
              <button
                onClick={() => setQuizOpen(true)}
                className="btn btn-primary text-lg px-8 py-4"
              >
                Получить 2–3 варианта под мои даты
              </button>
              <a
                href="#catalog"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 px-6 py-4 rounded-[var(--radius-md)] transition-all font-medium"
              >
                Смотреть туры
                <ChevronDown className="w-5 h-5" />
              </a>
            </div>

            {/* Микрокопи под CTA */}
            <p className="text-white/80 text-sm mb-8">
              Бесплатная консультация. Ответим за 30 минут. Без спама.
            </p>

            {/* Микро-доказательство */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-white/80 text-sm">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Местная команда
              </span>
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Договор и чек
              </span>
              <span className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Поддержка в мессенджере
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
      </section>

      {/* ============ TRUST STRIP #1 (с tooltips) ============ */}
      <section className="py-4 bg-white/95 backdrop-blur-sm border-y border-stone-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-sm">
            {/* РТО 022173 */}
            <div className="group relative cursor-help">
              <span className="flex items-center gap-2 text-stone-800">
                <BadgeCheck className="w-4 h-4 text-ocean" />
                РТО 022173
              </span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-navy text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-300 whitespace-nowrap z-50 shadow-lg">
                Мы внесены в Единый федеральный реестр туроператоров
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy" />
              </div>
            </div>
            
            {/* Страхование туров */}
            <div className="group relative cursor-help">
              <span className="flex items-center gap-2 text-stone-800">
                <Shield className="w-4 h-4 text-ocean" />
                Страхование туров
              </span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-navy text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-300 whitespace-nowrap z-50 shadow-lg">
                Финансовая ответственность застрахована на 500 млн ₽
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy" />
              </div>
            </div>
            
            {/* 5.0 Яндекс */}
            <div className="group relative cursor-help">
              <a href="https://yandex.ru/maps" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-2 text-stone-800 hover:text-ocean transition-colors">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                5.0 Яндекс
              </a>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-navy text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-300 whitespace-nowrap z-50 shadow-lg">
                Максимальный рейтинг на основе реальных отзывов клиентов
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy" />
              </div>
            </div>
            
            {/* Член АТОР */}
            <div className="group relative cursor-help">
              <span className="flex items-center gap-2 text-stone-800">
                <Award className="w-4 h-4 text-ocean" />
                Член АТОР
              </span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-navy text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-300 whitespace-nowrap z-50 shadow-lg">
                Ассоциация туроператоров России — гарантия профессионализма
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy" />
              </div>
            </div>
            
            {/* План Б запасной */}
            <div className="group relative cursor-help">
              <span className="flex items-center gap-2 text-stone-800">
                <Clock className="w-4 h-4 text-ocean" />
                План Б запасной
              </span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-navy text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-300 whitespace-nowrap z-50 shadow-lg">
                Гарантия замены тура при форс-мажоре без доплат
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-navy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ БЛОК 2: КОМУ ПОДХОДИТ / НЕ ПОДОЙДЁТ ============ */}
      <section className="section-premium bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Кому подойдёт комфорт-формат
            </h2>
            <p className="text-base max-w-2xl mx-auto text-stone-600">
              Честный самоотбор — чтобы ваше путешествие оправдало ожидания
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Подходит */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="tour-card p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-emerald-500/10">
                  <Target className="w-5 h-5 text-emerald-500" />
                </div>
                <h3 className="text-lg font-bold text-emerald-600">Вам подойдёт, если вы:</h3>
              </div>
              <ul className="space-y-3">
                {suitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-stone-600">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Не подходит */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="tour-card p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-amber-500/10">
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                </div>
                <h3 className="text-lg font-bold text-amber-600">Возможно, не подойдёт, если вы:</h3>
              </div>
              <ul className="space-y-3">
                {notSuitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-stone-600">
                    <X className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 pt-4 border-t border-stone-200 text-sm text-stone-500">
                Для активного отдыха смотрите наш{' '}
                <a href="/formats/active" className="text-ocean hover:underline">формат «Активный»</a>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ БЛОК 3: УТП "ПОЧЕМУ САХТРЭВЕЛ" ============ */}
      <section className="section-premium" style={{ background: 'var(--c-bg)' }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-stone-800">
              Почему СахТрэвел
            </h2>
            <p className="text-base max-w-2xl mx-auto text-stone-600">
              Мы не просто организуем туры — мы создаём впечатления
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {utpCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl bg-stone"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center bg-ocean/10">
                  <card.icon className="w-7 h-7 text-ocean" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-stone-800">{card.title}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ БЛОК 3: СОЦИАЛЬНАЯ СТАТИСТИКА (Траст-бар #2) ============ */}
      <StatsSection />

      {/* ============ БЛОК 4: КАТАЛОГ ТУРОВ ============ */}
      <section id="catalog" className="section-premium bg-stone">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Каталог туров
            </h2>
            <p className="text-base text-stone-600">
              Выберите своё идеальное путешествие
            </p>
          </motion.div>

          {/* Эмоциональные фильтры */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {emotionalFilters.map(ef => (
              <button
                key={ef.id}
                onClick={() => {
                  if (ef.filter === 'all') {
                    resetFilters();
                  } else {
                    setFilters(prev => ({
                      ...prev,
                      islands: ef.filter.split(',')
                    }));
                  }
                }}
                className="chip flex items-center gap-2"
                aria-pressed={ef.filter === 'all' ? !hasActiveFilters : filters.islands.join(',') === ef.filter}
              >
                <ef.icon className="w-4 h-4 text-ocean" />
                {ef.label}
              </button>
            ))}
          </div>

          {/* Фильтры */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {Object.entries(ISLAND_LABELS).map(([key, label]) => (
              <button
                key={key}
                onClick={() => toggleIsland(key)}
                className="chip"
                aria-pressed={filters.islands.includes(key)}
              >
                {label}
              </button>
            ))}
            {DURATION_RANGES.map(range => (
              <button
                key={range.id}
                onClick={() => setFilters(prev => ({ ...prev, duration: prev.duration === range.id ? null : range.id }))}
                className="chip"
                aria-pressed={filters.duration === range.id}
              >
                {range.label}
              </button>
            ))}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-4 py-2 rounded-full text-sm transition-colors text-ocean hover:text-ocean-hover"
              >
                <RefreshCw className="w-4 h-4" />
                Сбросить
              </button>
            )}
          </div>

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <p className="text-stone-600">
              Найдено: <span className="font-semibold text-stone-800">{filteredTours.length}</span> {местось(filteredTours.length, 'тур', 'тура', 'туров')}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="select"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Tour Cards - 2 колонки на десктопе (Quick Win #6: увеличенный gap) */}
          {filteredTours.length > 0 ? (
            <>
              <div className="tour-grid-premium">
                {filteredTours.slice(0, visibleCount).map((tour, idx) => (
                  <TourCard key={tour.id} tour={tour} index={idx} onOpenQuiz={() => setQuizOpen(true)} />
                ))}
              </div>

              {visibleCount < filteredTours.length && (
                <div className="text-center mt-10">
                  <button
                    onClick={() => setVisibleCount(prev => prev + 4)}
                    className="btn btn-secondary"
                  >
                    Показать ещё
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="tour-card p-10 text-center">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center bg-stone">
                <Filter className="w-8 h-8 text-stone-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-800">Не нашли подходящий тур?</h3>
              <p className="mb-6 max-w-md mx-auto text-stone-600">
                Мы создадим индивидуальный маршрут специально для вас.
              </p>
              <button onClick={() => setQuizOpen(true)} className="btn btn-primary">
                Создать мой тур
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============ БЛОК 5: КОНВЕРСИОННЫЙ БЛОК "НЕ НАШЛИ?" ============ */}
      <section className="py-12 md:py-16" style={{ background: 'var(--c-primary)' }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center text-white"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Не нашли идеальный вариант?
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Соберём маршрут под ваши даты — пришлём 2–3 сценария с расчётом за 24 часа
            </p>
            
            <div className="tour-card p-6 md:p-8 text-left">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Примерные даты"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                />
                <input
                  type="text"
                  placeholder="Кол-во человек"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <select className="select w-full">
                  <option value="calm">Темп: спокойный</option>
                  <option value="medium">Темп: средний</option>
                </select>
                <input
                  type="text"
                  placeholder="WhatsApp / Telegram / телефон"
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                />
              </div>
              <button className="w-full mt-4 btn btn-primary py-4">
                Получить 2–3 сценария
              </button>
              <p className="text-center text-sm mt-3 text-stone-400">
                Бесплатно. Без спама. Только варианты и расчёт.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ БЛОК 6: МИНИ-КЕЙСЫ ============ */}
      <section className="section-premium bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Как мы решаем задачи
            </h2>
            <p className="text-stone-600">
              Реальные истории наших путешественников
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {miniCases.map((caseItem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="tour-card overflow-hidden"
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={caseItem.image}
                    alt={caseItem.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg">{caseItem.title}</h3>
                    <p className="text-white/80 text-sm">{caseItem.subtitle}</p>
                  </div>
                </div>
                
                <div className="p-5 space-y-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-amber-600">Задача:</span>
                    <p className="text-sm text-stone-600 mt-1">{caseItem.problem}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-ocean">Решение:</span>
                    <p className="text-sm text-stone-600 mt-1">{caseItem.solution}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600">Результат:</span>
                    <p className="text-sm text-stone-600 mt-1">{caseItem.result}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-stone-200">
                    <div className="flex items-start gap-2">
                      <Quote className="w-5 h-5 flex-shrink-0 text-stone-300" />
                      <p className="text-sm italic text-stone-500">{caseItem.quote}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ БЛОК 7: ЭКСПЕРТНОСТЬ (ГИДЫ) ============ */}
      <section className="section-premium" style={{ background: 'var(--c-bg)' }}>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Наши эксперты
            </h2>
            <p className="text-base max-w-2xl mx-auto text-stone-600">
              Люди, которые влюблены в Сахалин
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-5 rounded-2xl bg-stone"
              >
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <Image
                    src={guide.image}
                    alt={guide.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <h3 className="text-base font-bold mb-1 text-stone-800">{guide.name}</h3>
                <p className="text-sm mb-2 text-ocean">{guide.role}</p>
                <p className="text-xs mb-3 text-stone-400">{guide.experience}</p>
                <p className="text-sm italic text-stone-600">«{guide.quote}»</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ БЛОК 6: ОТЗЫВЫ ============ */}
      <section id="reviews-block" className="section-premium bg-stone">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Что говорят путешественники
            </h2>
            <p className="text-stone-600">
              5.0/5 на Яндексе • 98% рекомендуют нас
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {comfortReviews.slice(0, 6).map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="tour-card p-6 flex flex-col"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm mb-4 flex-1 leading-relaxed text-stone-600">«{review.text}»</p>
                <div className="pt-4 border-t border-stone-200">
                  <p className="font-semibold text-sm text-stone-800">{review.author}</p>
                  <p className="text-xs text-stone-400">{review.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button onClick={() => setQuizOpen(true)} className="btn btn-primary">
              Хочу такие же эмоции!
            </button>
          </div>
        </div>
      </section>

      {/* ============ БЛОК 7: КАК МЫ РАБОТАЕМ ============ */}
      <section className="section-premium bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Как мы работаем
            </h2>
            <p className="text-stone-600">
              4 простых шага до путешествия
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative p-5 rounded-2xl bg-stone"
              >
                <div className="text-4xl font-bold mb-3 text-ocean/20">{step.step}</div>
                <h3 className="text-lg font-bold mb-2 text-stone-800">{step.title}</h3>
                <p className="text-sm text-stone-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ БЛОК 8: ГАРАНТИИ ============ */}
      <section className="section-premium bg-stone">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Ваши гарантии
            </h2>
            <p className="text-stone-600">
              Путешествуйте спокойно
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {guarantees.map((g, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="tour-card p-5 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center bg-emerald-500/10">
                  <g.icon className="w-6 h-6 text-emerald-500" />
                </div>
                <h3 className="font-bold mb-2 text-stone-800">{g.title}</h3>
                <p className="text-sm text-stone-600">{g.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Что включено */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 max-w-4xl mx-auto"
          >
            <div className="tour-card p-6 md:p-8">
              <h3 className="text-xl font-bold mb-6 text-center text-stone-800">Что входит в стоимость</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2 text-emerald-600">
                    <Check className="w-5 h-5" /> Включено
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500" />Проживание в комфортных отелях</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500" />Все трансферы по маршруту</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500" />Питание по программе</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500" />Опытный гид-проводник</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-500" />Входные билеты и страховка</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2 text-red-600">
                    <X className="w-5 h-5" /> Не включено
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-start gap-2"><X className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-500" />Авиабилеты до Южно-Сахалинска</li>
                    <li className="flex items-start gap-2"><X className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-500" />Личные расходы, сувениры</li>
                  </ul>
                  <p className="mt-3 text-sm text-ocean">Помощь с авиабилетами — бесплатно</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ БЛОК 9: FAQ ============ */}
      <section className="section-premium bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 text-stone-800">
              Частые вопросы
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {comfortFAQ.map((item, idx) => (
              <div key={idx} className="tour-card overflow-hidden">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === idx ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left transition-colors text-stone-800"
                >
                  <span className="font-medium pr-4">{item.question}</span>
                  {expandedFAQ === idx ? (
                    <ChevronUp className="w-5 h-5 flex-shrink-0 text-ocean" />
                  ) : (
                    <ChevronDown className="w-5 h-5 flex-shrink-0 text-stone-400" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedFAQ === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-4 text-sm leading-relaxed text-stone-600">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <p className="text-center mt-8 text-stone-400">
            Не нашли ответ?{' '}
            <button onClick={() => setQuizOpen(true)} className="hover:underline text-ocean">
              Напишите нам →
            </button>
          </p>
        </div>
      </section>

      {/* ============ БЛОК 10: ФИНАЛЬНЫЙ CTA ============ */}
      <section className="relative section-premium-hero overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/gallery/panorama.webp"
            alt="Сахалин"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean/95 to-navy/90" />
        </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center text-white mb-10"
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
                Готовы открыть Сахалин?
              </h2>
              <p className="text-white/90">
                Оставьте заявку — и мы создадим путешествие вашей мечты. Бесплатная консультация.
              </p>
            </motion.div>

            {formStatus === 'success' ? (
              <div className="tour-card p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-emerald-500/10">
                  <Check className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-stone-800">Заявка принята!</h3>
                <p className="text-stone-600">Свяжемся с вами в течение 30 минут</p>
              </div>
            ) : (
              <div className="tour-card p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Ваше имя"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                    <input
                      type="text"
                      placeholder="Даты (примерно)"
                      value={formData.dates}
                      onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Кол-во человек"
                      value={formData.people}
                      onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                    <select
                      value={formData.channel}
                      onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                      className="select w-full"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="telegram">Telegram</option>
                      <option value="phone">Звонок</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Телефон или @username"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                  />
                  <button type="submit" className="w-full btn btn-primary py-4">
                    Получить индивидуальное предложение
                  </button>
                  <p className="text-center text-sm text-stone-400">
                    Бесплатно и ни к чему не обязывает. Ответим за 30 минут.
                  </p>
                  <p className="text-center text-xs mt-2 text-stone-400">
                    Нажимая кнопку, вы соглашаетесь с{' '}
                    <a href="/privacy" className="underline hover:no-underline text-ocean">
                      политикой конфиденциальности
                    </a>
                  </p>
                </form>

                {/* Альтернативные контакты */}
                <div className="mt-6 pt-6 border-t border-stone-200">
                  <p className="text-center text-sm mb-3 text-stone-600">
                    Или свяжитесь напрямую:
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 text-sm">
                    <a href="tel:+79241234567" className="flex items-center gap-2 hover:opacity-80 text-stone-800">
                      <Phone className="w-4 h-4 text-ocean" />
                      +7 924 123-45-67
                    </a>
                    <a href="mailto:info@sakhtravel.ru" className="flex items-center gap-2 hover:opacity-80 text-stone-800">
                      <Mail className="w-4 h-4 text-ocean" />
                      info@sakhtravel.ru
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============ STICKY КНОПКИ (МОБАЙЛ) ============ */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden p-4 z-40 bg-white border-t border-stone-200">
        <div className="flex gap-3">
          <a
            href="https://wa.me/79241234567"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 text-white rounded-2xl font-semibold"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
          <button onClick={() => setQuizOpen(true)} className="flex-1 btn btn-primary py-3">
            Подобрать тур
          </button>
        </div>
      </div>

      {/* ============ QUIZ MODAL ============ */}
      <AnimatePresence>
        {quizOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuizOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg rounded-2xl z-50 overflow-auto max-h-[90vh] bg-white"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-stone-800">Подбор комфорт-тура</h3>
                  <button onClick={() => setQuizOpen(false)}>
                    <X className="w-6 h-6 text-stone-400" />
                  </button>
                </div>

                {formStatus === 'success' ? (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 bg-emerald-500/10">
                      <Check className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-stone-800">Заявка принята!</h3>
                    <p className="text-stone-600">Свяжемся с вами в течение 30 минут</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Ваше имя"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                    <input
                      type="text"
                      placeholder="Даты (примерно)"
                      value={formData.dates}
                      onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                    <input
                      type="text"
                      placeholder="Кол-во человек"
                      value={formData.people}
                      onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                    <div className="flex gap-2">
                      {['whatsapp', 'telegram', 'phone'].map(ch => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setFormData({ ...formData, channel: ch })}
                          className="chip flex-1"
                          aria-pressed={formData.channel === ch}
                        >
                          {ch === 'whatsapp' ? 'WhatsApp' : ch === 'telegram' ? 'Telegram' : 'Звонок'}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Телефон или @username"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 focus:outline-none focus:ring-2 focus:ring-ocean/30"
                    />
                    <button type="submit" className="w-full btn btn-primary py-4">
                      Получить предложение
                    </button>
                    <p className="text-xs text-center text-stone-400">
                      Бесплатная консультация. Ответим за 30 минут.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for mobile sticky bar */}
      <div className="h-20 lg:hidden" />

      <Footer />
    </div>
  );
}

// ============ TOUR CARD COMPONENT ============
function TourCard({ tour, index, onOpenQuiz }: { tour: ComfortTour; index: number; onOpenQuiz: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <div className="tour-card h-full flex flex-col lg:flex-row group">
        {/* Image */}
        <div className="relative lg:w-[55%] aspect-[4/3] lg:aspect-auto lg:min-h-[280px]">
          <Image
            src={tour.coverImage}
            alt={tour.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Бейджи */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {tour.badges.slice(0, 2).map(badge => {
              const badgeData = BADGE_LABELS[badge];
              return (
                <span key={badge} className="badge">
                  {badgeData?.emoji && <span>{badgeData.emoji}</span>}
                  {badgeData?.label || badge}
                </span>
              );
            })}
          </div>
          {/* Рейтинг */}
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-stone-800">5.0</span>
          </div>
        </div>

        {/* Content */}
        <div className="lg:w-[45%] p-5 lg:p-6 flex flex-col">
          <h3 className="text-lg lg:text-xl font-bold mb-1.5 text-stone-800">{tour.title}</h3>
          <p className="text-sm mb-3 text-stone-400">
            {getIslandLabels(tour.islands)} • {tour.days} {местось(tour.days, 'день', 'дня', 'дней')}
          </p>

          {/* Highlights */}
          <ul className="space-y-1.5 mb-4 flex-1">
            {tour.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="text-sm leading-relaxed text-stone-600">
                {h}
              </li>
            ))}
          </ul>

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs mb-4 pt-3 border-t border-stone-200 text-stone-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {tour.bestSeason}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              до {tour.maxPeople}
            </span>
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {DIFFICULTY_LABELS[tour.difficulty]}
            </span>
          </div>

          {/* Price + CTAs */}
          <div className="flex items-center justify-between">
            {tour.priceFrom && (
              <div>
                <span className="text-xs text-stone-400">от </span>
                <span className="text-xl font-bold text-stone-800">{formatPrice(tour.priceFrom)} ₽</span>
              </div>
            )}
            <button onClick={onOpenQuiz} className="btn btn-primary text-sm px-4">
              Подробнее
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ============ HELPER: Склонение ============
function местось(n: number, one: string, two: string, five: string): string {
  const abs = Math.abs(n) % 100;
  const n1 = abs % 10;
  if (abs > 10 && abs < 20) return five;
  if (n1 > 1 && n1 < 5) return two;
  if (n1 === 1) return one;
  return five;
}
