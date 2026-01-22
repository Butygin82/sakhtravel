// Расширенный тип Tour для каталога
export interface ComfortTour {
  id: string;
  slug: string;
  title: string;
  islands: ('sakhalin' | 'iturup' | 'kunashir' | 'shikotan')[];
  days: number;
  nights: number;
  seasonMonths: number[]; // 5-10 (май-октябрь)
  comfortLevel: 3 | 4 | 5; // звёзды отелей
  pace: 'calm' | 'medium';
  activityLevel: 1 | 2 | 3 | 4 | 5;
  groupFormat: 'mini' | 'individual' | 'both';
  maxPeople: number; // до X человек
  difficulty: 'easy' | 'medium' | 'hard'; // простая / средняя / сложная
  priceFrom: number | null; // null = "расчёт под даты"
  badges: string[]; // макс 3 бейджа из BADGE_LABELS
  highlights: string[]; // 3-4 строки "что внутри"
  coverImage: string;
  bestSeason: string;
  nextAvailableDate?: string;
}

export const DIFFICULTY_LABELS: Record<string, string> = {
  easy: 'Простая',
  medium: 'Средняя',
  hard: 'Сложная'
};

export const ISLAND_LABELS: Record<string, string> = {
  sakhalin: 'Сахалин',
  iturup: 'Итуруп',
  kunashir: 'Кунашир',
  shikotan: 'Шикотан'
};

export const PACE_LABELS: Record<string, string> = {
  calm: 'Спокойный',
  medium: 'Средний'
};

export const GROUP_FORMAT_LABELS: Record<string, string> = {
  mini: 'Мини-группа',
  individual: 'Индивидуально',
  both: 'Мини-группа / Индивидуально'
};

// Премиальный словарь бейджей (существительные, без "лучший/уникальный")
export const BADGE_LABELS: Record<string, { label: string; emoji?: string }> = {
  // Острова
  '2_islands': { label: '2 острова' },
  '2_islands_shikotan': { label: '2 острова + Шикотан' },
  'iturup_4d': { label: 'Итуруп за 4 дня' },
  'max_sakhalin': { label: 'Максимум Сахалина' },
  // Ключевые локации
  'aniva_lighthouse': { label: 'Маяк Анива' },
  'white_rocks': { label: 'Белые скалы' },
  'volcanoes': { label: 'Вулканы и кратерные озёра' },
  // Сервис и комфорт
  'comfort_pace': { label: 'Комфортный темп' },
  'thermals_included': { label: 'Термальные источники' },
  'gastro_busse': { label: 'Гастро: озеро Буссе' },
  'hotels_4star': { label: 'Отели 4*' },
  'comfort_transport': { label: 'Комфортный транспорт' },
  'easy_level': { label: 'Лёгкая сложность' },
  // Старые (для совместимости)
  hit: { label: 'Хит', emoji: '🔥' },
  first_time: { label: 'Для первого раза' },
  calm: { label: 'Спокойный темп' },
  new: { label: 'Новинка' },
  high_rating: { label: 'Высокий рейтинг', emoji: '🏆' }
};

export const DURATION_RANGES = [
  { id: '3-5', label: '3–5 дней', min: 3, max: 5 },
  { id: '6-8', label: '6–8 дней', min: 6, max: 8 },
  { id: '9-12', label: '9–12 дней', min: 9, max: 12 },
  { id: '13+', label: '13+ дней', min: 13, max: 100 }
];

export const MONTHS = [
  { id: 5, label: 'Май' },
  { id: 6, label: 'Июнь' },
  { id: 7, label: 'Июль' },
  { id: 8, label: 'Август' },
  { id: 9, label: 'Сентябрь' },
  { id: 10, label: 'Октябрь' }
];

export const BUDGET_RANGES = [
  { id: 'under50', label: 'до 50 000 ₽', min: 0, max: 50000 },
  { id: '50-80', label: '50–80 000 ₽', min: 50000, max: 80000 },
  { id: '80-120', label: '80–120 000 ₽', min: 80000, max: 120000 },
  { id: 'over120', label: 'от 120 000 ₽', min: 120000, max: Infinity }
];

export const SORT_OPTIONS = [
  { id: 'recommended', label: 'Рекомендуем' },
  { id: 'popular', label: 'Популярные' },
  { id: 'price_asc', label: 'Дешевле' },
  { id: 'duration_desc', label: 'Дольше' },
  { id: 'nearest', label: 'Ближайшие даты' }
];

// Туры категории "Комфорт" — премиальный формат с эмоциональным storytelling
export const comfortTours: ComfortTour[] = [
  // === ТУР 1: Сахалин и Итуруп — 8 дней ===
  {
    id: 'comfort-sakh-iturup',
    slug: 'sakhalin-iturup-8days',
    title: 'Два острова за одно путешествие: Сахалин + Итуруп',
    islands: ['sakhalin', 'iturup'],
    days: 8,
    nights: 7,
    seasonMonths: [6, 7, 8, 9],
    comfortLevel: 4,
    pace: 'calm',
    activityLevel: 2,
    groupFormat: 'both',
    maxPeople: 16,
    difficulty: 'easy',
    priceFrom: 125000,
    badges: ['2_islands', 'comfort_pace', 'thermals_included'],
    highlights: [
      'Увидите Белые скалы — 28 км вулканических берегов, где океан встречается с лавой',
      'Согреетесь в термальных источниках после дня впечатлений',
      'Остановитесь в отелях 4* — никаких палаток и спартанских условий',
      'Забудьте о логистике: пропуска, трансферы, билеты — всё организуем'
    ],
    coverImage: '/gallery/stolbchaty.webp',
    bestSeason: 'июль–сентябрь',
    nextAvailableDate: '15 июля 2026'
  },
  // === ТУР 2: 7 Чудес Сахалина — 9 дней ===
  {
    id: 'comfort-7-wonders',
    slug: '7-chudes-sahalina',
    title: '7 Чудес Сахалина: от маяка Анива до озера Буссе',
    islands: ['sakhalin'],
    days: 9,
    nights: 8,
    seasonMonths: [6, 7, 8, 9],
    comfortLevel: 4,
    pace: 'calm',
    activityLevel: 2,
    groupFormat: 'both',
    maxPeople: 12,
    difficulty: 'easy',
    priceFrom: 98000,
    badges: ['max_sakhalin', 'aniva_lighthouse', 'gastro_busse'],
    highlights: [
      'Доберётесь до легендарного маяка Анива — одного из самых красивых в мире',
      'Попробуете свежайшие устрицы прямо на озере Буссе — вкус, который запомните',
      'Увидите арки и гроты Мыса Великан — фотографии, которые не нужно фильтровать',
      'Вернётесь в комфортный отель 4* после каждого дня приключений'
    ],
    coverImage: '/gallery/aniva.webp',
    bestSeason: 'июль–сентябрь',
    nextAvailableDate: '20 июня 2026'
  },
  // === ТУР 3: Сахалин + Кунашир + Шикотан — 10 дней ===
  {
    id: 'comfort-sakh-kunashir-shikotan',
    slug: 'sakhalin-kunashir-shikotan',
    title: 'К краю России: Кунашир и затерянный Шикотан',
    islands: ['sakhalin', 'kunashir', 'shikotan'],
    days: 10,
    nights: 9,
    seasonMonths: [7, 8, 9],
    comfortLevel: 4,
    pace: 'medium',
    activityLevel: 3,
    groupFormat: 'mini',
    maxPeople: 12,
    difficulty: 'medium',
    priceFrom: 165000,
    badges: ['2_islands_shikotan', 'volcanoes', 'comfort_pace'],
    highlights: [
      'Спуститесь в кальдеру Головнина — к кипящим озёрам внутри вулкана',
      'Встанете у базальтовых колонн мыса Столбчатый — творение природы за миллионы лет',
      'Ощутите край земли на Шикотане — куда не добраться без вертолёта или парома',
      'Отдохнёте в уютных отелях после каждого дня открытий'
    ],
    coverImage: '/gallery/volcano.webp',
    bestSeason: 'июль–сентябрь',
    nextAvailableDate: '25 июля 2026'
  },
  // === ТУР 4: Итуруп — 4 дня ===
  {
    id: 'comfort-iturup-4days',
    slug: 'iturup-4days',
    title: 'Итуруп за 4 дня: вулканы, термы и океан',
    islands: ['iturup'],
    days: 4,
    nights: 3,
    seasonMonths: [7, 8, 9],
    comfortLevel: 3,
    pace: 'medium',
    activityLevel: 2,
    groupFormat: 'mini',
    maxPeople: 12,
    difficulty: 'easy',
    priceFrom: 85000,
    badges: ['iturup_4d', 'white_rocks', 'thermals_included'],
    highlights: [
      'Пройдёте по лавовому плато Янкито — застывшей реке огня посреди океана',
      'Увидите Белые скалы с высоты — пемза, отполированная тысячелетиями',
      'Искупаетесь в реке Кипящей, где вода нагрета вулканом до +40°',
      'Успеете всё за 4 дня — идеально для короткого отпуска'
    ],
    coverImage: '/gallery/stolbchaty.webp',
    bestSeason: 'июль–сентябрь'
  },
  // === ТУР 5: Южный Сахалин — 6 дней ===
  {
    id: 'comfort-south-sakhalin',
    slug: 'south-sakhalin-comfort',
    title: 'Южный Сахалин: море, маяки и термальный отдых',
    islands: ['sakhalin'],
    days: 6,
    nights: 5,
    seasonMonths: [5, 6, 7, 8, 9, 10],
    comfortLevel: 4,
    pace: 'calm',
    activityLevel: 2,
    groupFormat: 'both',
    maxPeople: 14,
    difficulty: 'easy',
    priceFrom: 68000,
    badges: ['comfort_pace', 'thermals_included', 'easy_level'],
    highlights: [
      'Встретите рассвет у скал Мыса Великан — арки и гроты прямо из фантастических фильмов',
      'Расслабитесь в термальных источниках Синегорские — целебная вода +52°',
      'Остановитесь в отеле 4* со спа — настоящий отдых, а не выживание',
      'Темп без спешки: 1–2 локации в день, время на «просто подышать»'
    ],
    coverImage: '/gallery/hotspring.webp',
    bestSeason: 'май–октябрь',
    nextAvailableDate: '1 июня 2026'
  },
  // === ТУР 6: Кунашир — 7 дней ===
  {
    id: 'comfort-kunashir-7days',
    slug: 'kunashir-7days',
    title: 'Кунашир: остров огня, воды и тишины',
    islands: ['kunashir'],
    days: 7,
    nights: 6,
    seasonMonths: [7, 8, 9],
    comfortLevel: 3,
    pace: 'medium',
    activityLevel: 3,
    groupFormat: 'mini',
    maxPeople: 10,
    difficulty: 'medium',
    priceFrom: 115000,
    badges: ['volcanoes', 'thermals_included', 'comfort_pace'],
    highlights: [
      'Заглянете в кратер Головнина — два озера разных цветов внутри вулкана',
      'Встанете у колонн мыса Столбчатый — базальтовые «органные трубы» высотой с дом',
      'Согреетесь в горячих источниках прямо в дикой природе — без стен и потолков',
      'Всё организуем: пропуска, трансферы, размещение — вам только прилететь'
    ],
    coverImage: '/gallery/volcano.webp',
    bestSeason: 'июль–сентябрь'
  },
  // === ТУР 7: Все Курилы — 14 дней ===
  {
    id: 'comfort-all-kurils',
    slug: 'all-kurils-comfort',
    title: 'Большое путешествие: все 4 острова Курильской гряды',
    islands: ['sakhalin', 'iturup', 'kunashir', 'shikotan'],
    days: 14,
    nights: 13,
    seasonMonths: [7, 8],
    comfortLevel: 3,
    pace: 'medium',
    activityLevel: 3,
    groupFormat: 'mini',
    maxPeople: 10,
    difficulty: 'medium',
    priceFrom: 245000,
    badges: ['2_islands_shikotan', 'volcanoes', 'white_rocks'],
    highlights: [
      'Увидите все 4 острова за одну поездку — от Сахалина до края земли',
      'Пройдёте по Белым скалам, Столбчатому и кальдере Головнина',
      'Резервные дни на погоду — если туман, перенесём, а не отменим',
      'Лучшее размещение на каждом острове — насколько возможно на краю мира'
    ],
    coverImage: '/gallery/panorama.webp',
    bestSeason: 'июль–август'
  },
  // === ТУР 8: Гастротур — 5 дней ===
  {
    id: 'comfort-gastro-tour',
    slug: 'gastro-tour-sakhalin',
    title: 'Гастрономический Сахалин: вкус края земли',
    islands: ['sakhalin'],
    days: 5,
    nights: 4,
    seasonMonths: [6, 7, 8, 9, 10],
    comfortLevel: 5,
    pace: 'calm',
    activityLevel: 1,
    groupFormat: 'individual',
    maxPeople: 8,
    difficulty: 'easy',
    priceFrom: 95000,
    badges: ['gastro_busse', 'hotels_4star', 'easy_level'],
    highlights: [
      'Попробуете устрицы прямо на озере Буссе — свежее не бывает, буквально из воды',
      'Продегустируете икру, гребешок и краба на рыбном рынке Южно-Сахалинска',
      'Поужинаете в авторских ресторанах — местные шефы удивят вас',
      'Остановитесь в бутик-отеле — темп только ваш, никакой групповой спешки'
    ],
    coverImage: '/gallery/hero.webp',
    bestSeason: 'июнь–октябрь'
  },
  // === ТУР 9: Романтический — 6 дней ===
  {
    id: 'comfort-romantic',
    slug: 'romantic-sakhalin',
    title: 'Романтический Сахалин: путешествие для двоих',
    islands: ['sakhalin'],
    days: 6,
    nights: 5,
    seasonMonths: [6, 7, 8, 9],
    comfortLevel: 5,
    pace: 'calm',
    activityLevel: 1,
    groupFormat: 'individual',
    maxPeople: 2,
    difficulty: 'easy',
    priceFrom: 125000,
    badges: ['hotels_4star', 'thermals_included', 'easy_level'],
    highlights: [
      'Приватные экскурсии — только вы двое и гид, без посторонних',
      'Романтические ужины с видом на Охотское море — столик уже забронирован',
      'Термальные спа-процедуры для пары — расслабление после приключений',
      'Гибкий темп: хотите спать до обеда — пожалуйста, это ваш отпуск'
    ],
    coverImage: '/gallery/hotspring.webp',
    bestSeason: 'июнь–сентябрь'
  },
  // === ТУР 10: Выходные на Сахалине — 3 дня ===
  {
    id: 'comfort-weekend',
    slug: 'sakhalin-weekend',
    title: 'Выходные на Сахалине: первое знакомство',
    islands: ['sakhalin'],
    days: 3,
    nights: 2,
    seasonMonths: [5, 6, 7, 8, 9, 10],
    comfortLevel: 4,
    pace: 'calm',
    activityLevel: 1,
    groupFormat: 'individual',
    maxPeople: 10,
    difficulty: 'easy',
    priceFrom: 45000,
    badges: ['easy_level', 'hotels_4star', 'comfort_transport'],
    highlights: [
      'За 3 дня поймёте, хотите ли вернуться на неделю — спойлер: захотите',
      'Увидите главное: Мыс Великан или Бухту Тихую — выберем вместе',
      'Отель 4* в центре города + все трансферы — ни о чём не думаете',
      'Попробуете местные морепродукты — вкус, который не забудется'
    ],
    coverImage: '/gallery/wildlife.webp',
    bestSeason: 'май–октябрь',
    nextAvailableDate: '25 мая 2026'
  },
  // === ТУР 11: Фототур — 7 дней ===
  {
    id: 'comfort-photo',
    slug: 'photo-tour-sakhalin',
    title: 'Фототур «Золотой час»: рассветы и закаты Сахалина',
    islands: ['sakhalin'],
    days: 7,
    nights: 6,
    seasonMonths: [6, 7, 8, 9],
    comfortLevel: 4,
    pace: 'calm',
    activityLevel: 2,
    groupFormat: 'mini',
    maxPeople: 8,
    difficulty: 'easy',
    priceFrom: 89000,
    badges: ['aniva_lighthouse', 'comfort_pace', 'hotels_4star'],
    highlights: [
      'Снимете маяк Анива и Мыс Великан — лучшие ракурсы, проверенные годами',
      'Расписание под «золотой час» — встаём рано, но оно того стоит',
      'Бухта Тихая на рассвете — такие фото наберут тысячи лайков',
      'Комфортный отель между съёмками — есть где отдохнуть и зарядить технику'
    ],
    coverImage: '/gallery/panorama.webp',
    bestSeason: 'июнь–сентябрь'
  },
  // === ТУР 12: Осенний Сахалин — 5 дней ===
  {
    id: 'comfort-autumn',
    slug: 'autumn-sakhalin',
    title: 'Осенний Сахалин: золотая тайга и тишина',
    islands: ['sakhalin'],
    days: 5,
    nights: 4,
    seasonMonths: [9, 10],
    comfortLevel: 4,
    pace: 'calm',
    activityLevel: 2,
    groupFormat: 'both',
    maxPeople: 12,
    difficulty: 'easy',
    priceFrom: 58000,
    badges: ['comfort_pace', 'easy_level', 'hotels_4star'],
    highlights: [
      'Увидите тайгу в золоте и багрянце — краски, которых нет нигде на материке',
      'Насладитесь тишиной: туристов мало, локации — только для вас',
      'Согреетесь в термальных источниках — контраст прохладного воздуха и горячей воды',
      'Остановитесь в отеле 4* — после прогулок вернётесь в тепло и уют'
    ],
    coverImage: '/gallery/wildlife.webp',
    bestSeason: 'сентябрь–октябрь',
    nextAvailableDate: '10 сентября 2026'
  }
];

// Отзывы специфичные для комфорт-сегмента
export interface ComfortReview {
  id: string;
  author: string;
  location: string;
  avatar?: string;
  text: string;
  rating: number;
  keywords: string[]; // организация, комфорт, темп и т.д.
  tourTitle?: string;
}

export const comfortReviews: ComfortReview[] = [
  {
    id: 'rev-1',
    author: 'Елена и Сергей',
    location: 'Москва',
    text: 'Организация на высшем уровне! Не было ни одной накладки за 10 дней. Отели отличные, трансферы всегда вовремя. Особенно ценно, что темп был комфортным — успевали и посмотреть всё, и отдохнуть.',
    rating: 5,
    keywords: ['организация', 'без накладок', 'темп'],
    tourTitle: 'Сахалин + Кунашир'
  },
  {
    id: 'rev-2',
    author: 'Ирина',
    location: 'Санкт-Петербург',
    text: 'Давно искала тур, где не надо бегать галопом. Здесь всё идеально: спокойный ритм, время "подышать", и при этом увидели все ключевые места. Комфорт на каждом этапе.',
    rating: 5,
    keywords: ['комфорт', 'темп', 'спокойный ритм'],
    tourTitle: 'Южный Сахалин'
  },
  {
    id: 'rev-3',
    author: 'Алексей и Марина',
    location: 'Новосибирск',
    text: 'Когда из-за погоды отменился рейс на Итуруп, ребята мгновенно перестроили программу. Никакого стресса — просто сообщили план Б и всё организовали. Вот это сервис!',
    rating: 5,
    keywords: ['план Б', 'сервис', 'без стресса'],
    tourTitle: 'Все Курилы'
  },
  {
    id: 'rev-4',
    author: 'Наталья',
    location: 'Краснодар',
    text: 'Первый раз на Сахалине. Выбрала комфорт-тур и не пожалела. Всё продумано: встреча в аэропорту, отель в центре, трансферы до каждой точки. Мне оставалось только наслаждаться.',
    rating: 5,
    keywords: ['продумано', 'комфорт', 'первый раз'],
    tourTitle: 'Сахалин комфорт'
  },
  {
    id: 'rev-5',
    author: 'Дмитрий',
    location: 'Екатеринбург',
    text: 'Ездили с женой, нам обоим за 50. Важен был спокойный темп и хорошие отели. Всё получили! Экскурсии не утомительные, еда вкусная, логистика без сюрпризов.',
    rating: 5,
    keywords: ['темп', 'логистика', 'без сюрпризов'],
    tourTitle: 'Романтический Сахалин'
  },
  {
    id: 'rev-6',
    author: 'Ольга и Павел',
    location: 'Казань',
    text: 'Координатор был на связи всегда. Любой вопрос решался за минуты. Чувствовали себя как VIP-гости, хотя брали обычный комфорт-тур. Рекомендуем!',
    rating: 5,
    keywords: ['координатор', 'сервис', 'на связи'],
    tourTitle: 'Сахалин + Кунашир'
  }
];

// Мини-кейсы для блока доверия
export interface ComfortCase {
  id: string;
  title: string;
  audience: string;
  duration: string;
  challenge: string;
  solution: string;
  result: string;
}

export const comfortCases: ComfortCase[] = [
  {
    id: 'case-1',
    title: 'Пара 40+: идеальный баланс',
    audience: 'Пара из Москвы, 45 и 48 лет',
    duration: '7 дней',
    challenge: 'Хотели увидеть главное, но без гонки. Важен комфорт и время на отдых.',
    solution: 'Собрали маршрут с 1-2 активностями в день, отели 4*, запасной день на релакс.',
    result: 'Увидели маяк Анива, термы, мыс Великан. Вернулись отдохнувшими, а не уставшими.'
  },
  {
    id: 'case-2',
    title: 'Друзья на Итурупе: план Б сработал',
    audience: '4 друга из Питера, 35-40 лет',
    duration: '10 дней (Итуруп + Сахалин)',
    challenge: 'Погода на Курилах непредсказуема. Рейс отменили на 2 дня.',
    solution: 'Активировали план Б: дополнительные экскурсии на Сахалине, перебронь без доплат.',
    result: 'Группа увидела всё запланированное + бонусом горячие источники. Без стресса и паники.'
  }
];

// FAQ для комфорт-сегмента
export interface FAQItem {
  question: string;
  answer: string;
}

export const comfortFAQ: FAQItem[] = [
  {
    question: 'Что если погода сорвёт планы на Курилах?',
    answer: 'У нас всегда есть план Б. Мы закладываем резервные дни и альтернативные маршруты. Если рейс отменяют — организуем дополнительные экскурсии, перебронируем без доплат. Вы узнаёте о решении, а не о проблеме.'
  },
  {
    question: 'Насколько насыщенная программа? Можно "помедленнее"?',
    answer: 'В комфорт-турах — 1-2 ключевые активности в день. Остальное время на "подышать", фото, еду. Можете пропустить экскурсию и остаться в отеле — это нормально.'
  },
  {
    question: 'Что включено, а что считается отдельно?',
    answer: 'Включено: проживание, трансферы, экскурсии по программе, сопровождение. Отдельно: авиабилеты до Сахалина, личные расходы, сувениры. Полный список — в программе каждого тура.'
  },
  {
    question: 'Какие отели обычно выбирают в комфорт-формате?',
    answer: 'На Сахалине — отели 3-4* в центре Южно-Сахалинска. На Курилах — лучшие гостевые дома на островах (там нет отелей привычного формата, но условия комфортные). Конкретные варианты обсуждаем под ваш запрос.'
  },
  {
    question: 'Как устроены перелёты/стыковки между островами?',
    answer: 'Мы берём логистику на себя: подбираем оптимальные рейсы, следим за расписанием, встречаем и провожаем. Если нужно — организуем вертолёт или катер как опцию.'
  },
  {
    question: 'Сколько времени в дороге в день?',
    answer: 'Мы планируем маршруты так, чтобы переезды занимали не больше 2-3 часов в день. Если едем дальше — делаем остановки на видовых точках и обед.'
  },
  {
    question: 'Можно ли поехать индивидуально, а не в группе?',
    answer: 'Да, большинство наших комфорт-туров доступны в индивидуальном формате. Стоимость выше, но вы получаете полную гибкость по датам и темпу.'
  },
  {
    question: 'Как забронировать и что дальше?',
    answer: 'Оставляете заявку → мы связываемся в течение 30 минут → обсуждаем детали и присылаем программу за 24 часа → подписываем договор и вносите предоплату → готово!'
  }
];

// Helper функции
export function formatPrice(price: number): string {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function getIslandLabels(islands: string[]): string {
  return islands.map(i => ISLAND_LABELS[i] || i).join(' + ');
}
