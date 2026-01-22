"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Activity, CreditCard, RefreshCw, ExternalLink, ChevronDown } from 'lucide-react';

type TravelSegment = 'comfort' | 'vip' | 'mice' | 'active' | 'family' | 'fishing';

interface FearItem {
  title: string;
  shortAnswer: string;
  whatWeDo: string[];
  whatYouGet: string[];
  linkText: string;
  linkHref: string;
}

interface SegmentContent {
  weather: FearItem;
  tempo: FearItem;
  cost: FearItem;
  changes: FearItem;
  primaryCTA: string;
  secondaryCTA: string;
  microcopy: string;
}

const segmentContentMap: Record<TravelSegment, SegmentContent> = {
  comfort: {
    weather: {
      title: 'Погода и логистика',
      shortAnswer: 'Перестраиваем маршрут по погодным "окнам", чтобы ключевые впечатления сохранились.',
      whatWeDo: [
        'Мониторим прогноз заранее и предупреждаем о рисках',
        'Меняем порядок дней, переносим ключевые точки на "окно"',
        'Подставляем равноценные замены (термы/гастро/видовые)'
      ],
      whatYouGet: [
        'Понятный план на ближайшие сутки без стресса',
        'Максимум "хайлайтов" даже при смене погоды'
      ],
      linkText: 'Как работает план Б',
      linkHref: '#comfort-details'
    },
    tempo: {
      title: 'Темп и нагрузка',
      shortAnswer: 'Можно ехать в мягком темпе и "облегчать" дни по ходу.',
      whatWeDo: [
        'Подбираем темп под вас (спокойный/средний)',
        'Делаем паузы и короткие версии прогулок',
        'Держим альтернативу "без долгих переходов"'
      ],
      whatYouGet: [
        'Впечатления без гонки и перегруза',
        'Комфортный ритм + больше времени на отдых'
      ],
      linkText: 'Пример комфортного дня',
      linkHref: '#comfort-details'
    },
    cost: {
      title: 'Стоимость и доплаты',
      shortAnswer: 'Смета прозрачна: заранее показываем включено/не включено и фиксируем ключевые статьи.',
      whatWeDo: [
        'Даём список "включено / не включено" до оплаты',
        'Фиксируем основные расходы в смете',
        'Согласуем любые доп.опции заранее (по желанию)'
      ],
      whatYouGet: [
        'Никаких внезапных доплат "на месте"',
        'Понимание полной суммы и границ бюджета'
      ],
      linkText: 'Что входит в стоимость',
      linkHref: '#lead'
    },
    changes: {
      title: 'Переносы и возвраты',
      shortAnswer: 'Условия переносов/возвратов понятны заранее и фиксируются документально.',
      whatWeDo: [
        'Объясняем правила до бронирования и прописываем в договоре',
        'Помогаем подобрать альтернативные даты/сценарий',
        'Даём пошаговый план "что делать, если планы изменились"'
      ],
      whatYouGet: [
        'Спокойствие: есть правила и понятные шаги',
        'Быстрое решение без хаоса в переписке'
      ],
      linkText: 'Условия переносов и документы',
      linkHref: '#lead'
    },
    primaryCTA: 'Подробнее о решениях',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Ответим в рабочее время • можно без звонка'
  },
  vip: {
    weather: {
      title: 'Погода и логистика',
      shortAnswer: 'Держим план Б без потери уровня: альтернативы "того же класса", решения через консьержа.',
      whatWeDo: [
        'Планируем по погодным "окнам" и приоритетным слотам',
        'Пересобираем дни, чтобы сохранить highlights',
        'Предлагаем равноценные премиум-альтернативы (сервис/локации)'
      ],
      whatYouGet: [
        'Сохранение качества опыта даже при форс-мажоре',
        'Быстрые решения без лишних согласований'
      ],
      linkText: 'Как мы держим уровень при смене погоды',
      linkHref: '#comfort-details'
    },
    tempo: {
      title: 'Темп и нагрузка',
      shortAnswer: 'Ваш ритм — главный: гибкий тайминг и приватность вместо "группового расписания".',
      whatWeDo: [
        'Собираем маршрут под ваши предпочтения и темп',
        'Меняем программу по ходу без стресса (по согласованию)',
        'Добавляем больше приватных точек/пауз'
      ],
      whatYouGet: [
        'Максимум комфорта и свободы в поездке',
        'Меньше контактов, больше приватности'
      ],
      linkText: 'Пример premium-дня',
      linkHref: '#comfort-details'
    },
    cost: {
      title: 'Стоимость и доплаты',
      shortAnswer: 'Сразу показываем уровни сервиса и фиксируем выбранную конфигурацию.',
      whatWeDo: [
        'Даем 2–3 сценария по уровню (база/выше/максимум)',
        'Фиксируем выбранные опции в смете',
        'Любые апгрейды — только по вашему подтверждению'
      ],
      whatYouGet: [
        'Контроль бюджета без сюрпризов',
        'Понятно, за что платите и что получаете'
      ],
      linkText: 'Смета и уровни сервиса',
      linkHref: '#lead'
    },
    changes: {
      title: 'Переносы и возвраты',
      shortAnswer: 'Консьерж помогает быстро пересобрать маршрут и даты в рамках условий.',
      whatWeDo: [
        'Проговариваем условия переносов/возвратов до оплаты',
        'Предлагаем альтернативные окна/маршруты',
        'Держим коммуникацию "в одном окне" через консьержа'
      ],
      whatYouGet: [
        'Быстрая пересборка без потери качества',
        'Меньше времени на организацию и согласования'
      ],
      linkText: 'Условия и сопровождение консьержа',
      linkHref: '#lead'
    },
    primaryCTA: 'Обсудить детали',
    secondaryCTA: 'Примеры VIP-программ',
    microcopy: 'Консьерж 24/7 • приватность • лучшие размещения'
  },
  mice: {
    weather: {
      title: 'Погода и логистика',
      shortAnswer: 'План Б — часть проекта: держим тайминг группы и цель мероприятия.',
      whatWeDo: [
        'Составляем сценарии замен под погодные риски',
        'Планируем перемещения по "окнам" и резервам',
        'Оперативно перестраиваем расписание с ответственными'
      ],
      whatYouGet: [
        'Сохранение тайминга и цели мероприятия',
        'Прозрачные решения без "аврала"'
      ],
      linkText: 'План Б для корпоративных групп',
      linkHref: '#comfort-details'
    },
    tempo: {
      title: 'Темп и нагрузка',
      shortAnswer: 'Балансируем "дело/вау/отдых" под вашу задачу и состав участников.',
      whatWeDo: [
        'Согласуем целевую нагрузку (лёгкая/средняя/активная)',
        'Делаем альтернативы для разных уровней вовлечения',
        'Встраиваем паузы и буферы по времени'
      ],
      whatYouGet: [
        'Участники не "выгорают" и остаются вовлечёнными',
        'Управляемый темп без потери впечатлений'
      ],
      linkText: 'Пример сценария и тайминга',
      linkHref: '#comfort-details'
    },
    cost: {
      title: 'Стоимость и доплаты',
      shortAnswer: 'Смета по статьям + регламент изменений: всё согласуется заранее.',
      whatWeDo: [
        'Готовим смету по статьям (логистика/проживание/питание/активности)',
        'Фиксируем допущения и переменные (если есть)',
        'Любые изменения — через согласование и допсмету'
      ],
      whatYouGet: [
        'Финансовую предсказуемость и контроль',
        'Понятные правила изменений без конфликтов'
      ],
      linkText: 'Пример сметы и регламента',
      linkHref: '#lead'
    },
    changes: {
      title: 'Переносы и возвраты',
      shortAnswer: 'Условия, роли и коммуникации фиксируем заранее — как в проекте.',
      whatWeDo: [
        'Прописываем ответственность сторон и порядок решений',
        'Делаем план переноса/замены активностей по рискам',
        'Даем единое окно коммуникации (PM/координатор)'
      ],
      whatYouGet: [
        'Предсказуемый процесс даже при изменениях',
        'Быстрое согласование без "цепочек"'
      ],
      linkText: 'Условия и проектное сопровождение',
      linkHref: '#lead'
    },
    primaryCTA: 'Получить КП и смету',
    secondaryCTA: 'Кейсы и форматы',
    microcopy: 'Ответим в мессенджере за 30 минут (в рабочее время) • КП и смета — за 24 часа'
  },
  family: {
    weather: {
      title: 'Погода и логистика',
      shortAnswer: 'При плохой погоде меняем план на тёплый и дето-дружелюбный, без потери смысла.',
      whatWeDo: [
        'Перестраиваем дни по погодным "окнам"',
        'Подбираем альтернативы: термы/видовые/лёгкие локации',
        'Сокращаем "лишние" перемещения, где возможно'
      ],
      whatYouGet: [
        'Спокойный день без мучительных ожиданий',
        'Программа, где детям комфортно'
      ],
      linkText: 'Как мы адаптируем план для семьи',
      linkHref: '#comfort-details'
    },
    tempo: {
      title: 'Темп и нагрузка',
      shortAnswer: 'Темп и остановки подстраиваем под возраст и ресурс детей.',
      whatWeDo: [
        'Согласуем оптимальный ритм (короче дни/больше пауз)',
        'Делаем короткие маршруты и альтернативы',
        'Планируем санитарные остановки и время на отдых'
      ],
      whatYouGet: [
        'Меньше капризов и усталости',
        'Больше удовольствия у детей и родителей'
      ],
      linkText: 'Пример семейного дня',
      linkHref: '#comfort-details'
    },
    cost: {
      title: 'Стоимость и доплаты',
      shortAnswer: 'Заранее показываем, что включено, и фиксируем бюджетные рамки для семьи.',
      whatWeDo: [
        'Прописываем включено/не включено до оплаты',
        'Обсуждаем детские нюансы (питание/места/опции) заранее',
        'Согласуем любые доп.расходы до поездки'
      ],
      whatYouGet: [
        'Прозрачный бюджет без сюрпризов',
        'Понимание, что нужно докупить/взять'
      ],
      linkText: 'Что входит в семейную программу',
      linkHref: '#lead'
    },
    changes: {
      title: 'Переносы и возвраты',
      shortAnswer: 'Правила переносов понятны заранее, помогаем быстро перестроить даты.',
      whatWeDo: [
        'Объясняем условия и фиксируем в договоре',
        'Подбираем другие даты/вариант маршрута',
        'Подсказываем пошагово, что делать'
      ],
      whatYouGet: [
        'Уверенность: всё решаемо и по правилам',
        'Быстрое решение без лишнего стресса'
      ],
      linkText: 'Условия переносов для семьи',
      linkHref: '#lead'
    },
    primaryCTA: 'Подробнее о решениях',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Можно без звонка • ответим в рабочее время'
  },
  fishing: {
    weather: {
      title: 'Погода и логистика',
      shortAnswer: 'Подстраиваем выходы под погодные окна, держим запасные точки и сценарии.',
      whatWeDo: [
        'Планируем по погоде и волне, подтверждаем окна заранее',
        'Держим альтернативные точки/форматы (берег/лодка)',
        'Перестраиваем график выходов, чтобы сохранить результат'
      ],
      whatYouGet: [
        'Выходы "в правильное время", меньше пустых дней',
        'Больше шансов на хороший результат'
      ],
      linkText: 'Как планируем рыбалку по погоде',
      linkHref: '#comfort-details'
    },
    tempo: {
      title: 'Темп и нагрузка',
      shortAnswer: 'Настраиваем формат под ваш ритм: от "в удовольствие" до "полных дней на воде".',
      whatWeDo: [
        'Согласуем желаемую интенсивность и длительность выходов',
        'Делаем паузы и комфортный быт между рыбалками',
        'Подбираем опции для восстановления (баня/термы/отдых)'
      ],
      whatYouGet: [
        'Меньше усталости, больше удовольствия',
        'Комфорт между выходами на воду'
      ],
      linkText: 'Форматы рыбалки и дневной ритм',
      linkHref: '#comfort-details'
    },
    cost: {
      title: 'Стоимость и доплаты',
      shortAnswer: 'Смета понятна: заранее согласуем лодку/гидов/опции и фиксируем выбранное.',
      whatWeDo: [
        'Прописываем, что включено в базу (гиды/выходы/трансферы)',
        'Отдельно согласуем переменные (VIP-лодка/доп.выходы)',
        'Любые изменения — только по вашему подтверждению'
      ],
      whatYouGet: [
        'Понимание финальной стоимости и опций',
        'Контроль бюджета без "внезапно нужно доплатить"'
      ],
      linkText: 'Что включено в рыболовную программу',
      linkHref: '#lead'
    },
    changes: {
      title: 'Переносы и возвраты',
      shortAnswer: 'Если даты меняются — предлагаем альтернативные окна и сезонные варианты в рамках условий.',
      whatWeDo: [
        'Сразу проговариваем правила переносов по сезону',
        'Подбираем другие даты/маршрут под нужную рыбу',
        'Даём план действий по шагам'
      ],
      whatYouGet: [
        'Быстрое решение без потери сезона',
        'Понимание, какие варианты доступны'
      ],
      linkText: 'Условия переносов рыбалки',
      linkHref: '#lead'
    },
    primaryCTA: 'Подробнее о решениях',
    secondaryCTA: 'Сезоны и виды рыбы',
    microcopy: 'Подберём точки и окна • ответим в рабочее время'
  },
  active: {
    weather: {
      title: 'Погода и логистика',
      shortAnswer: 'При плохой погоде меняем треки на безопасные альтернативы без потери красоты.',
      whatWeDo: [
        'Отслеживаем ветер/осадки/видимость и предупреждаем',
        'Меняем маршрут на альтернативный по уровню и условиям',
        'Переносим ключевые точки на погодное "окно"'
      ],
      whatYouGet: [
        'Безопасный трек вместо "героизма"',
        'Впечатления сохраняются, риск снижается'
      ],
      linkText: 'План Б для трекинга',
      linkHref: '#comfort-details'
    },
    tempo: {
      title: 'Темп и нагрузка',
      shortAnswer: 'Подбираем уровень сложности и можем "облегчить" маршрут по ходу.',
      whatWeDo: [
        'Согласуем уровень (лёгкий/средний/сложный)',
        'Делаем варианты короче/длиннее по самочувствию',
        'Контролируем темп группы и точки отдыха'
      ],
      whatYouGet: [
        'Удовольствие без перегруза и травм',
        'Понятный темп и поддержка гида'
      ],
      linkText: 'Уровни сложности и подготовка',
      linkHref: '#comfort-details'
    },
    cost: {
      title: 'Стоимость и доплаты',
      shortAnswer: 'Заранее фиксируем базу и предупреждаем про переменные (снаряжение/доп.опции).',
      whatWeDo: [
        'Прописываем включено/не включено до оплаты',
        'Согласуем аренду/снаряжение заранее (если нужно)',
        'Любые доп.опции — только по вашему выбору'
      ],
      whatYouGet: [
        'Понятный бюджет и список подготовок',
        'Никаких сюрпризов "на месте"'
      ],
      linkText: 'Что включено в активные программы',
      linkHref: '#lead'
    },
    changes: {
      title: 'Переносы и возвраты',
      shortAnswer: 'Если планы меняются — предлагаем альтернативные даты/маршруты в рамках условий.',
      whatWeDo: [
        'Фиксируем правила переносов до бронирования',
        'Подбираем сезонные альтернативы по вашему уровню',
        'Даём пошаговый порядок действий'
      ],
      whatYouGet: [
        'Быстрый план "что делать дальше"',
        'Возможность сохранить поездку, а не отменять'
      ],
      linkText: 'Условия переносов и документы',
      linkHref: '#lead'
    },
    primaryCTA: 'Подробнее о решениях',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Подскажем сложность • можно без звонка'
  }
};

interface FearsSectionProps {
  selectedSegment?: TravelSegment;
}

export default function FearsSection({ selectedSegment = 'comfort' }: FearsSectionProps) {
  const [openItem, setOpenItem] = useState<string | null>('weather');
  const content = segmentContentMap[selectedSegment];

  const scrollToLead = () => {
    const element = document.getElementById('lead');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 overflow-hidden">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
        backgroundSize: '32px 32px'
      }} />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="type-h2 text-[var(--c-navy)] mb-4">
            Если что-то пойдёт не по плану — у нас есть решения
          </h2>
          <p className="text-lg md:text-xl text-[var(--c-text-2)] max-w-3xl mx-auto">
            4 типовых риска и как мы их закрываем, чтобы поездка оставалась комфортной
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4 mb-16"
        >
          {/* Weather */}
          <AccordionItem
            isOpen={openItem === 'weather'}
            onClick={() => setOpenItem(openItem === 'weather' ? null : 'weather')}
            icon={<CloudRain className="w-5 h-5" />}
            item={content.weather}
          />

          {/* Tempo */}
          <AccordionItem
            isOpen={openItem === 'tempo'}
            onClick={() => setOpenItem(openItem === 'tempo' ? null : 'tempo')}
            icon={<Activity className="w-5 h-5" />}
            item={content.tempo}
          />

          {/* Cost */}
          <AccordionItem
            isOpen={openItem === 'cost'}
            onClick={() => setOpenItem(openItem === 'cost' ? null : 'cost')}
            icon={<CreditCard className="w-5 h-5" />}
            item={content.cost}
          />

          {/* Changes */}
          <AccordionItem
            isOpen={openItem === 'changes'}
            onClick={() => setOpenItem(openItem === 'changes' ? null : 'changes')}
            icon={<RefreshCw className="w-5 h-5" />}
            item={content.changes}
          />
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-3">
            <button onClick={scrollToLead} className="btn btn-primary text-base md:text-lg px-8 py-3">
              {content.primaryCTA}
            </button>
            <a
              href="https://wa.me/79242208888"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary text-base md:text-lg px-8 py-3"
            >
              {content.secondaryCTA}
            </a>
          </div>
          <p className="text-sm text-[var(--c-text-2)]">{content.microcopy}</p>
        </motion.div>
      </div>
    </section>
  );
}

// Accordion Item Component
interface AccordionItemProps {
  isOpen: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  item: FearItem;
}

function AccordionItem({ isOpen, onClick, icon, item }: AccordionItemProps) {
  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-white/60 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 overflow-hidden">
      {/* Trigger */}
      <button
        onClick={onClick}
        className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left hover:bg-[var(--c-primary)]/[0.02] transition-colors duration-200"
      >
        <div className="flex items-center gap-4 flex-1">
          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[var(--c-primary)]/10 to-[var(--c-ocean)]/10 rounded-xl flex items-center justify-center text-[var(--c-primary)]">
            {icon}
          </div>
          <div className="flex-1">
            <h3 className="text-lg md:text-xl font-bold text-[var(--c-navy)] tracking-tight">
              {item.title}
            </h3>
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-[var(--c-text-2)] transition-transform duration-300 flex-shrink-0 ml-4 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Content */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <div className="px-6 md:px-8 pb-6 md:pb-8 space-y-6">
          {/* Short Answer */}
          <div className="pl-16">
            <p className="text-base md:text-lg text-[var(--c-navy)] font-semibold leading-relaxed">
              {item.shortAnswer}
            </p>
          </div>

          {/* What We Do */}
          <div className="pl-16 space-y-3">
            <h4 className="text-sm font-bold text-[var(--c-primary)] uppercase tracking-wider mb-3">
              Что делаем
            </h4>
            <ul className="space-y-2">
              {item.whatWeDo.map((text, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 bg-[var(--c-primary)] rounded-full mt-2" />
                  <span className="text-sm md:text-base text-[var(--c-text)] leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What You Get */}
          <div className="pl-16 space-y-3">
            <h4 className="text-sm font-bold text-[var(--c-ocean)] uppercase tracking-wider mb-3">
              Что вы получаете
            </h4>
            <ul className="space-y-2">
              {item.whatYouGet.map((text, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-1.5 h-1.5 bg-[var(--c-ocean)] rounded-full mt-2" />
                  <span className="text-sm md:text-base text-[var(--c-text)] leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Link */}
          <div className="pl-16">
            <a
              href={item.linkHref}
              className="inline-flex items-center gap-2 text-sm md:text-base text-[var(--c-primary)] hover:text-[var(--c-ocean)] font-medium transition-colors group/link"
            >
              {item.linkText}
              <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}