"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Car, Clock, CloudRain, X, ExternalLink } from 'lucide-react';

type TravelSegment = 'comfort' | 'vip' | 'mice' | 'active' | 'family' | 'fishing';

interface CardContent {
  title: string;
  lead: string;
  bullets: string[];
  buttonText: string;
  icon: React.ReactNode;
}

interface ModalContent {
  title: string;
  intro: string;
  sections: {
    heading: string;
    items: string[];
  }[];
  footer?: string;
  ctaText: string;
}

interface SegmentContent {
  h2: string;
  sub: string;
  cards: {
    accommodation: CardContent;
    transport: CardContent;
    tempo: CardContent;
    planB: CardContent;
  };
  modals: {
    accommodation: ModalContent;
    transport: ModalContent;
    tempo: ModalContent;
    planB: ModalContent;
  };
  cases: {
    problem: string;
    solution: string;
    result: string;
  }[];
  primaryCTA: string;
  secondaryCTA: string;
  microcopy: string;
}

const segmentContentMap: Record<TravelSegment, SegmentContent> = {
  comfort: {
    h2: 'Комфорт — это детали',
    sub: 'Что именно делает поездку спокойной и удобной',
    cards: {
      accommodation: {
        title: 'Размещение',
        lead: 'Уютные места с понятным уровнем комфорта',
        bullets: [
          'Санузел и тепло — по стандарту',
          'Локации без «бытовых сюрпризов»',
          'Подбираем под сезон и ваш темп'
        ],
        buttonText: 'Смотреть примеры размещения',
        icon: <Home className="w-6 h-6" />
      },
      transport: {
        title: 'Транспорт',
        lead: 'Дорога — часть отдыха, а не испытание',
        bullets: [
          'Комфортные переезды и остановки',
          'Тайминг и время в пути — заранее',
          'Минимум лишних пересадок'
        ],
        buttonText: 'Как мы выстраиваем логистику',
        icon: <Car className="w-6 h-6" />
      },
      tempo: {
        title: 'Темп',
        lead: 'Без гонки, с паузами и свободным временем',
        bullets: [
          '1–2 ключевые точки в день',
          'Паузы «на вид» и на отдых',
          'Можно без долгих прогулок'
        ],
        buttonText: 'Пример дня в комфорт-туре',
        icon: <Clock className="w-6 h-6" />
      },
      planB: {
        title: 'План Б по погоде',
        lead: 'Погода меняется — впечатления сохраняются',
        bullets: [
          'Альтернативы на каждый день',
          'Перестраиваем по «окнам»',
          'Решение заранее, не в последний момент'
        ],
        buttonText: 'Как работает план Б',
        icon: <CloudRain className="w-6 h-6" />
      }
    },
    modals: {
      accommodation: {
        title: 'Где вы живёте в комфорт-турах',
        intro: 'Мы выбираем размещение так, чтобы после маршрута вы отдыхали, а не «восстанавливались».',
        sections: [
          {
            heading: 'Что считается «Комфорт»',
            items: [
              'Тёплый номер и нормальная шумоизоляция',
              'Приватный санузел (где это возможно по локации)',
              'Завтраки/питание рядом или включено в программу',
              'Варианты по уровню: Комфорт+ / ближе к 4* (по запросу)'
            ]
          },
          {
            heading: 'Что важно знать',
            items: [
              'На некоторых точках Курил «идеального» выбора меньше — мы предлагаем лучшее доступное',
              'Конкретные объекты зависят от дат и наличия — подтверждаем при бронировании'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      },
      transport: {
        title: 'Как мы делаем дорогу комфортной',
        intro: 'Мы строим маршрут так, чтобы вы меньше «ехали ради того, чтобы ехать» и больше жили впечатлениями.',
        sections: [
          {
            heading: 'Принципы',
            items: [
              'Короткие плечи переездов, где возможно',
              'Остановки в видовых местах + санитарные паузы',
              'Время в пути всегда прописано в программе'
            ]
          },
          {
            heading: 'Типы транспорта',
            items: [
              'Город/трасса: минивэн/комфортный транспорт',
              'Природные локации: внедорожник/спецтранспорт по маршруту',
              'Морские участки (если есть): катер/переправа по погодным окнам'
            ]
          },
          {
            heading: 'Что вы получаете',
            items: [
              'Понятный тайминг дня',
              'Помощь с багажом/посадками',
              'Координатор на связи при стыковках'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      },
      tempo: {
        title: 'Как выглядит день без перегруза',
        intro: 'Мы планируем так, чтобы впечатления были «в удовольствие», а не «на выносливость».',
        sections: [
          {
            heading: 'Спокойный день',
            items: [
              'Утро: выезд без раннего стресса',
              'День: 1 ключевая локация + обед + видовые остановки',
              'Вечер: свободное время / термы / спокойная прогулка'
            ]
          },
          {
            heading: 'День с локациями',
            items: [
              'Утро: переезд (с остановками)',
              'День: 2 точки, но без длинных пеших участков',
              'Вечер: возвращение без поздних заездов'
            ]
          }
        ],
        footer: 'Примечание: тайминг адаптируем под погоду и самочувствие группы.',
        ctaText: 'Задать вопрос'
      },
      planB: {
        title: 'План Б без потери смысла поездки',
        intro: 'Мы заранее продумываем альтернативы и переносы, чтобы ключевые точки случились.',
        sections: [
          {
            heading: 'Сценарий 1 — Туман/шторм',
            items: [
              'Меняем дни местами',
              'Переносим ключевую точку на погодное окно',
              'Добавляем «внутренние» локации/термы/гастро как замены'
            ]
          },
          {
            heading: 'Сценарий 2 — Сдвиг переправы/перелёта',
            items: [
              'Подстраиваем логистику и проживание',
              'Пересобираем программу так, чтобы вы не «теряли день»'
            ]
          },
          {
            heading: 'Сценарий 3 — Сильный дождь/ветер',
            items: [
              'Меняем активность на более комфортную',
              'Делаем день «видовой + тёплый» вместо «героического»'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      }
    },
    cases: [
      {
        problem: 'Туман закрыл одну из точек',
        solution: 'Поменяли дни местами + усилили термы',
        result: 'Ключевые места увидели, день прошёл спокойно'
      },
      {
        problem: 'Шторм сдвинул морской участок',
        solution: 'Перенесли переезд на окно + добавили новую локацию',
        result: 'Программа сохранилась, без «потерь» по впечатлениям'
      }
    ],
    primaryCTA: 'Получить программу под даты',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Ответим в мессенджере за 30 минут (в рабочее время) • Программа/расчёт — за 24 часа'
  },
  vip: {
    h2: 'Премиум — это приватность и точность',
    sub: 'Сервис, логистика и уровень, где всё «собрано под вас»',
    cards: {
      accommodation: {
        title: 'Размещение',
        lead: 'Лучшие категории и видовые варианты',
        bullets: [
          'Приоритет по лучшим номерам',
          'Тишина, виды, сервис',
          '2–3 уровня размещения на выбор'
        ],
        buttonText: 'Примеры премиум-размещения',
        icon: <Home className="w-6 h-6" />
      },
      transport: {
        title: 'Транспорт',
        lead: 'Персональная логистика без лишних контактов',
        bullets: [
          'Приватные трансферы',
          'Гибкий тайминг выездов',
          'Опции по запросу (где возможно)'
        ],
        buttonText: 'Как устроена private-логистика',
        icon: <Car className="w-6 h-6" />
      },
      tempo: {
        title: 'Темп',
        lead: 'Ваш ритм — не ритм группы',
        bullets: [
          'Гибкая программа «под настроение»',
          'Больше приватных точек',
          'Свободное время ежедневно'
        ],
        buttonText: 'Пример премиум-дня',
        icon: <Clock className="w-6 h-6" />
      },
      planB: {
        title: 'План Б по погоде',
        lead: 'Резервные решения без потери уровня',
        bullets: [
          'Планирование по погодным окнам',
          'Замены «того же класса»',
          'Решения через консьержа'
        ],
        buttonText: 'Как мы держим уровень',
        icon: <CloudRain className="w-6 h-6" />
      }
    },
    modals: {
      accommodation: {
        title: 'Что входит в премиум-уровень размещения',
        intro: 'Мы работаем с лучшими доступными вариантами и обеспечиваем приоритетное бронирование.',
        sections: [
          {
            heading: 'Уровень размещения',
            items: [
              'Лучшие номера/категории в объектах',
              'Видовые размещения, где это важно',
              'Приватность и тишина',
              'Возможность апгрейдов по запросу'
            ]
          },
          {
            heading: 'Что зависит от дат',
            items: [
              'Конкретные объекты подтверждаем при бронировании',
              'Предлагаем 2-3 варианта по уровню и бюджету'
            ]
          }
        ],
        ctaText: 'Обсудить детали'
      },
      transport: {
        title: 'Приватная логистика',
        intro: 'Мы организуем переезды так, чтобы вы не зависели от группы и расписания.',
        sections: [
          {
            heading: 'Как это работает',
            items: [
              'Приватные трансферы по маршруту',
              'Гибкий тайминг выездов/заездов',
              'Приоритетные стыковки',
              'Координатор на связи 24/7'
            ]
          },
          {
            heading: 'Опции',
            items: [
              'Спецтранспорт (катер/вертолёт) по запросу',
              'Комфорт в дороге: остановки, сопровождение'
            ]
          }
        ],
        ctaText: 'Обсудить детали'
      },
      tempo: {
        title: 'Как выглядит премиум-день',
        intro: 'Программа адаптируется под ваш ритм и настроение, а не наоборот.',
        sections: [
          {
            heading: 'День максимум впечатлений',
            items: [
              'Гибкий старт под вас',
              '2-3 ключевые точки + приватные локации',
              'Остановки и паузы по запросу'
            ]
          },
          {
            heading: 'День релакс',
            items: [
              'Спокойный темп с одной точкой',
              'Больше свободного времени',
              'Термы/гастро/видовые локации'
            ]
          }
        ],
        footer: 'Меняем программу по ходу без стресса и доплат.',
        ctaText: 'Обсудить детали'
      },
      planB: {
        title: 'Как мы держим уровень при изменениях',
        intro: 'Резервные решения планируем заранее, чтобы уровень сервиса не падал.',
        sections: [
          {
            heading: 'Погодные риски',
            items: [
              'Планирование по окнам + альтернативы того же класса',
              'Не просто замена, а равноценная программа'
            ]
          },
          {
            heading: 'Логистические риски',
            items: [
              'Резервные варианты переездов',
              'Приоритетные стыковки и трансферы'
            ]
          },
          {
            heading: 'Решения',
            items: [
              'Все изменения через консьержа',
              'Без потери уровня и ключевых точек'
            ]
          }
        ],
        ctaText: 'Обсудить детали'
      }
    },
    cases: [
      {
        problem: 'Погода изменила ключевую локацию',
        solution: 'Пересобрали порядок дней + добавили приватную точку',
        result: 'Все highlights выполнены, темп сохранился'
      },
      {
        problem: 'Плотные стыковки по логистике',
        solution: 'Перестроили маршрут + приватные трансферы',
        result: 'Без ожиданий и лишних контактов'
      }
    ],
    primaryCTA: 'Обсудить детали',
    secondaryCTA: 'Примеры VIP-программ',
    microcopy: 'Консьерж 24/7 • приватность • лучшие размещения'
  },
  mice: {
    h2: 'Корпоратив — это управление проектом',
    sub: 'Сценарий, смета, документы и контроль рисков',
    cards: {
      accommodation: {
        title: 'Размещение',
        lead: 'Единый стандарт для команды',
        bullets: [
          'Размещение блоками',
          'Удобная логистика до площадок',
          'Опции по уровню и бюджету'
        ],
        buttonText: 'Варианты размещения для групп',
        icon: <Home className="w-6 h-6" />
      },
      transport: {
        title: 'Транспорт',
        lead: 'Тайминг группы без хаоса',
        bullets: [
          'Трансферы под расписание',
          'Координаторы на перемещениях',
          'Резервные варианты'
        ],
        buttonText: 'Как ведём логистику группы',
        icon: <Car className="w-6 h-6" />
      },
      tempo: {
        title: 'Сценарий',
        lead: 'Под цель: тимбилдинг / сессия / мотивация',
        bullets: [
          'Чёткая структура дней',
          'Баланс «дело/вау/отдых»',
          'Ведущие и активности (если нужно)'
        ],
        buttonText: 'Пример сценария',
        icon: <Clock className="w-6 h-6" />
      },
      planB: {
        title: 'План Б по рискам',
        lead: 'Риски управляемы, ответственность прозрачна',
        bullets: [
          'Матрица рисков и план действий',
          'Погодные окна и замены',
          'Документы и согласования'
        ],
        buttonText: 'Как мы страхуем риски',
        icon: <CloudRain className="w-6 h-6" />
      }
    },
    modals: {
      accommodation: {
        title: 'Размещение для корпоративных групп',
        intro: 'Мы организуем размещение так, чтобы команда была вместе и на одном уровне.',
        sections: [
          {
            heading: 'Стандартизация',
            items: [
              'Единый уровень размещения для команды',
              'Размещение блоками в одном объекте',
              'Схема расселения по запросу'
            ]
          },
          {
            heading: 'Логистика',
            items: [
              'Удобная близость к площадкам мероприятий',
              'Опции по уровню: от комфорта до премиума',
              'Подтверждение блоков заранее'
            ]
          }
        ],
        ctaText: 'Получить КП и смету'
      },
      transport: {
        title: 'Логистика корпоративной группы',
        intro: 'Мы управляем перемещениями так, чтобы команда двигалась по расписанию без хаоса.',
        sections: [
          {
            heading: 'Организация',
            items: [
              'Точки сбора и тайминг',
              'Координаторы на ключевых перемещениях',
              'Трансферы под расписание мероприятий'
            ]
          },
          {
            heading: 'План на случай задержек',
            items: [
              'Резервные окна в тайминге',
              'Ответственные лица на связи',
              'Как обеспечиваем дисциплину без давления'
            ]
          }
        ],
        ctaText: 'Получить КП и смету'
      },
      tempo: {
        title: 'Сценарий корпоративного мероприятия',
        intro: 'Мы планируем программу под цель: тимбилдинг, стратегическая сессия или мотивация.',
        sections: [
          {
            heading: 'Тимбилдинг 3 дня',
            items: [
              'День 1: знакомство + легкая активность',
              'День 2: командные челленджи + природа',
              'День 3: рефлексия + финальное мероприятие'
            ]
          },
          {
            heading: 'Сессия + природа 4 дня',
            items: [
              'День 1-2: рабочие сессии + брейки',
              'День 3: командный день (вау-локации)',
              'День 4: свободное время + отъезд'
            ]
          }
        ],
        footer: 'Как измеряем результат: опционально через обратную связь команды.',
        ctaText: 'Получить КП и смету'
      },
      planB: {
        title: 'Управление рисками',
        intro: 'Мы планируем риски заранее, чтобы у вас была прозрачность и контроль.',
        sections: [
          {
            heading: 'Какие риски учитываем',
            items: [
              'Погода (туман/шторм/ветер)',
              'Логистика (задержки переправ/перелётов)',
              'Площадки (недоступность локаций)'
            ]
          },
          {
            heading: 'Как управляем',
            items: [
              'Матрица рисков в смете',
              'План Б по каждому дню',
              'Согласование изменений с заказчиком'
            ]
          },
          {
            heading: 'Документы',
            items: [
              'КП с планом Б',
              'Договор с прописанными сценариями',
              'Ответственные лица и контакты'
            ]
          }
        ],
        ctaText: 'Получить КП и смету'
      }
    },
    cases: [
      {
        problem: 'Погода изменила активность дня',
        solution: 'Заменили на равноценный сценарий + площадка',
        result: 'Цель тимбилдинга выполнена, тайминг сохранён'
      },
      {
        problem: 'Сдвиг логистики группы',
        solution: 'Перестроили трансферы + резервные окна',
        result: 'Команда приехала вовремя, без потерь по программе'
      }
    ],
    primaryCTA: 'Получить КП и смету',
    secondaryCTA: 'Кейсы и форматы',
    microcopy: 'Ответим в мессенджере за 30 минут (в рабочее время) • КП и смета — за 24 часа'
  },
  family: {
    h2: 'Семейный комфорт — это предсказуемость',
    sub: 'Темп, остановки и маршруты, удобные с детьми',
    cards: {
      accommodation: {
        title: 'Размещение',
        lead: 'Уютные места для семейного отдыха',
        bullets: [
          'Удобство для детей разного возраста',
          'Безопасность и чистота',
          'Питание рядом или включено'
        ],
        buttonText: 'Смотреть примеры размещения',
        icon: <Home className="w-6 h-6" />
      },
      transport: {
        title: 'Транспорт',
        lead: 'Комфортные переезды для всей семьи',
        bullets: [
          'Частые остановки для детей',
          'Комфортные автокресла (по запросу)',
          'Короткие плечи переездов'
        ],
        buttonText: 'Как мы организуем переезды',
        icon: <Car className="w-6 h-6" />
      },
      tempo: {
        title: 'Темп',
        lead: 'Размеренный ритм без перегруза',
        bullets: [
          'Программа под возраст детей',
          'Паузы на игры и отдых',
          'Гибкость по самочувствию'
        ],
        buttonText: 'Пример семейного дня',
        icon: <Clock className="w-6 h-6" />
      },
      planB: {
        title: 'План Б по погоде',
        lead: 'Всегда есть альтернатива для семьи',
        bullets: [
          'Детские активности в помещениях',
          'Безопасные замены локаций',
          'Решение с учётом детей'
        ],
        buttonText: 'Как работает план Б',
        icon: <CloudRain className="w-6 h-6" />
      }
    },
    modals: {
      accommodation: {
        title: 'Размещение для семей',
        intro: 'Мы выбираем места, где комфортно и родителям, и детям.',
        sections: [
          {
            heading: 'Что учитываем',
            items: [
              'Безопасность территории',
              'Удобство для детей разного возраста',
              'Питание и инфраструктура рядом'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      },
      transport: {
        title: 'Логистика для семей',
        intro: 'Переезды планируем так, чтобы дети не уставали.',
        sections: [
          {
            heading: 'Как организуем',
            items: [
              'Короткие плечи и частые остановки',
              'Автокресла по запросу',
              'Гибкий тайминг под режим детей'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      },
      tempo: {
        title: 'Как выглядит семейный день',
        intro: 'Программа адаптирована под возраст детей и семейный ритм.',
        sections: [
          {
            heading: 'Примерный день',
            items: [
              'Утро: спокойный выезд без ранних подъёмов',
              'День: 1-2 точки + игровые паузы',
              'Вечер: свободное время для семьи'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      },
      planB: {
        title: 'План Б для семей',
        intro: 'Если погода меняется, у нас всегда есть семейная альтернатива.',
        sections: [
          {
            heading: 'Варианты замен',
            items: [
              'Детские активности в помещениях',
              'Безопасные локации в любую погоду',
              'Гибкость под самочувствие детей'
            ]
          }
        ],
        ctaText: 'Задать вопрос'
      }
    },
    cases: [
      {
        problem: 'Дождь в день экскурсии',
        solution: 'Заменили на крытую локацию + детские активности',
        result: 'Дети довольны, программа выполнена'
      },
      {
        problem: 'Ребёнок устал в середине дня',
        solution: 'Сократили маршрут + добавили свободное время',
        result: 'Семья отдохнула, все остались довольны'
      }
    ],
    primaryCTA: 'Задать вопрос',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Ответим в мессенджере за 30 минут (в рабочее время) • Программа/расчёт — за 24 часа'
  },
  fishing: {
    h2: 'Рыбалка — это улов и организация',
    sub: 'Сезон, точки, гиды и комфорт между выходами',
    cards: {
      accommodation: {
        title: 'Размещение',
        lead: 'Комфортная база для рыбаков',
        bullets: [
          'Близость к рыбным точкам',
          'Место для снастей и улова',
          'Отдых между выходами'
        ],
        buttonText: 'Смотреть примеры размещения',
        icon: <Home className="w-6 h-6" />
      },
      transport: {
        title: 'Логистика',
        lead: 'До точек и обратно без проблем',
        bullets: [
          'Трансферы до рыбных мест',
          'Катера/лодки с опытными капитанами',
          'Помощь с перевозкой снастей'
        ],
        buttonText: 'Как организуем выезды',
        icon: <Car className="w-6 h-6" />
      },
      tempo: {
        title: 'График',
        lead: 'Под клёв и погодные окна',
        bullets: [
          'Ранние/поздние выезды по сезону',
          'Гибкость под клёв',
          'Отдых между активными днями'
        ],
        buttonText: 'Как планируем рыбалку',
        icon: <Clock className="w-6 h-6" />
      },
      planB: {
        title: 'План Б по погоде',
        lead: 'Альтернативные точки всегда есть',
        bullets: [
          'Запасные места под погоду',
          'Гиды знают сезонные точки',
          'Переносы без потери дней'
        ],
        buttonText: 'Как работает план Б',
        icon: <CloudRain className="w-6 h-6" />
      }
    },
    modals: {
      accommodation: {
        title: 'Размещение для рыбаков',
        intro: 'Мы выбираем базы, где можно и отдохнуть, и хранить снасти.',
        sections: [
          {
            heading: 'Что учитываем',
            items: [
              'Близость к рыбным точкам',
              'Место для снастей и улова',
              'Комфорт для отдыха между выходами'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      },
      transport: {
        title: 'Логистика рыболовных туров',
        intro: 'Мы организуем трансферы и катера для выездов на точки.',
        sections: [
          {
            heading: 'Как работаем',
            items: [
              'Трансферы до рыбных мест',
              'Катера с опытными капитанами',
              'Помощь с перевозкой снастей и улова'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      },
      tempo: {
        title: 'График рыбалки',
        intro: 'Мы планируем выезды под клёв, сезон и погодные окна.',
        sections: [
          {
            heading: 'Как строим график',
            items: [
              'Ранние/поздние выезды по сезону клёва',
              'Гибкость под активность рыбы',
              'Дни отдыха между активными выходами'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      },
      planB: {
        title: 'План Б для рыбалки',
        intro: 'Если погода меняется, гиды знают альтернативные точки.',
        sections: [
          {
            heading: 'Как работаем с погодой',
            items: [
              'Запасные места под ветер/шторм',
              'Гиды знают сезонные точки',
              'Переносы без потери рыболовных дней'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      }
    },
    cases: [
      {
        problem: 'Шторм закрыл выход на море',
        solution: 'Перенесли на речную точку + гид показал новое место',
        result: 'Улов был, день не пропал'
      },
      {
        problem: 'Клёв не пошёл на основной точке',
        solution: 'Гид сменил место на запасное',
        result: 'Улов есть, рыбаки довольны'
      }
    ],
    primaryCTA: 'Узнать подробнее',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Ответим в мессенджере за 30 минут (в рабочее время) • Программа/расчёт — за 24 часа'
  },
  active: {
    h2: 'Актив — это маршрут по вашему уровню',
    sub: 'Треки, безопасность и план Б по погоде',
    cards: {
      accommodation: {
        title: 'Размещение',
        lead: 'Отдых после активного дня',
        bullets: [
          'Комфортное восстановление',
          'Близость к стартам маршрутов',
          'Место для снаряжения'
        ],
        buttonText: 'Смотреть примеры размещения',
        icon: <Home className="w-6 h-6" />
      },
      transport: {
        title: 'Логистика',
        lead: 'До точек старта и обратно',
        bullets: [
          'Трансферы до маршрутов',
          'Спецтранспорт для природных зон',
          'Помощь с перевозкой снаряжения'
        ],
        buttonText: 'Как организуем выезды',
        icon: <Car className="w-6 h-6" />
      },
      tempo: {
        title: 'Уровень сложности',
        lead: 'Маршруты под вашу подготовку',
        bullets: [
          'От лёгких до сложных треков',
          'Оценка физической нагрузки',
          'Гибкость по самочувствию'
        ],
        buttonText: 'Как выбираем сложность',
        icon: <Clock className="w-6 h-6" />
      },
      planB: {
        title: 'План Б по погоде',
        lead: 'Безопасность превыше всего',
        bullets: [
          'Альтернативные маршруты',
          'Переносы по погодным окнам',
          'Гиды решают на месте'
        ],
        buttonText: 'Как работает план Б',
        icon: <CloudRain className="w-6 h-6" />
      }
    },
    modals: {
      accommodation: {
        title: 'Размещение для активных туров',
        intro: 'После активного дня важно восстановиться в комфорте.',
        sections: [
          {
            heading: 'Что учитываем',
            items: [
              'Комфортное восстановление сил',
              'Близость к точкам старта маршрутов',
              'Место для хранения снаряжения'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      },
      transport: {
        title: 'Логистика активных туров',
        intro: 'Мы организуем трансферы до точек старта и обратно.',
        sections: [
          {
            heading: 'Как работаем',
            items: [
              'Трансферы до начала маршрутов',
              'Спецтранспорт для природных зон',
              'Помощь с перевозкой снаряжения'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      },
      tempo: {
        title: 'Уровень сложности маршрутов',
        intro: 'Мы подбираем треки под вашу физическую подготовку.',
        sections: [
          {
            heading: 'Уровни',
            items: [
              'Лёгкие: 2-4 часа, без набора высоты',
              'Средние: 4-6 часов, умеренный набор',
              'Сложные: 6+ часов, значительный набор высоты'
            ]
          }
        ],
        footer: 'Гиды адаптируют темп под группу.',
        ctaText: 'Узнать подробнее'
      },
      planB: {
        title: 'План Б для активных туров',
        intro: 'Безопасность — приоритет. Если погода меняется, у нас есть запасные маршруты.',
        sections: [
          {
            heading: 'Как работаем с погодой',
            items: [
              'Альтернативные маршруты под погоду',
              'Переносы по безопасным окнам',
              'Гиды принимают решения на месте'
            ]
          }
        ],
        ctaText: 'Узнать подробнее'
      }
    },
    cases: [
      {
        problem: 'Сильный ветер на вершине',
        solution: 'Сменили маршрут на безопасный трек в лесу',
        result: 'День прошёл активно, безопасность соблюдена'
      },
      {
        problem: 'Группа устала быстрее',
        solution: 'Гид сократил маршрут и выбрал красивую точку',
        result: 'Все дошли, впечатления остались'
      }
    ],
    primaryCTA: 'Узнать подробнее',
    secondaryCTA: 'Задать вопрос в WhatsApp',
    microcopy: 'Ответим в мессенджере за 30 минут (в рабочее время) • Программа/расчёт — за 24 часа'
  }
};

interface ComfortDetailsProps {
  selectedSegment?: TravelSegment;
  onSegmentChange?: (segment: TravelSegment) => void;
}

type ModalType = 'accommodation' | 'transport' | 'tempo' | 'planB' | null;

export default function ComfortDetails({ selectedSegment = 'comfort', onSegmentChange }: ComfortDetailsProps) {
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const content = segmentContentMap[selectedSegment];

  const handleCardClick = (modalType: ModalType) => {
    setOpenModal(modalType);
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };

  const scrollToLead = () => {
    // Устанавливаем сегмент в квиз
    if (onSegmentChange) {
      onSegmentChange(selectedSegment);
    }
    
    // Скролл к квизу
    const element = document.getElementById('lead');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="comfort-details" className="relative pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 overflow-hidden">
      {/* Premium background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
        backgroundSize: '32px 32px'
      }} />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="type-h2 text-[var(--c-navy)] mb-4">
            {content.h2}
          </h2>
          <p className="text-lg md:text-xl text-[var(--c-text-2)] max-w-3xl mx-auto">
            {content.sub}
          </p>
        </motion.div>

        {/* 4 Cards Grid - Premium Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {/* Card 1: Accommodation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-500 border border-white/60"
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--c-primary)]/0 to-[var(--c-ocean)]/0 group-hover:from-[var(--c-primary)]/[0.02] group-hover:to-[var(--c-ocean)]/[0.02] transition-all duration-500" />
            
            <div className="relative">
              <div className="flex items-start gap-5 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[var(--c-primary)]/10 to-[var(--c-ocean)]/10 rounded-xl flex items-center justify-center text-[var(--c-primary)] shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  {content.cards.accommodation.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--c-navy)] mb-3 tracking-tight">
                    {content.cards.accommodation.title}
                  </h3>
                  <p className="text-[var(--c-text-2)] text-sm md:text-base leading-relaxed">
                    {content.cards.accommodation.lead}
                  </p>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {content.cards.accommodation.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[var(--c-text)]">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-[var(--c-primary)] rounded-full mt-2" />
                    <span className="text-sm md:text-base leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCardClick('accommodation')}
                className="w-full btn btn-secondary text-sm md:text-base flex items-center justify-center gap-2 group/btn"
              >
                {content.cards.accommodation.buttonText}
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Card 2: Transport */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-500 border border-white/60"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--c-primary)]/0 to-[var(--c-ocean)]/0 group-hover:from-[var(--c-primary)]/[0.02] group-hover:to-[var(--c-ocean)]/[0.02] transition-all duration-500" />
            
            <div className="relative">
              <div className="flex items-start gap-5 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[var(--c-primary)]/10 to-[var(--c-ocean)]/10 rounded-xl flex items-center justify-center text-[var(--c-primary)] shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  {content.cards.transport.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--c-navy)] mb-3 tracking-tight">
                    {content.cards.transport.title}
                  </h3>
                  <p className="text-[var(--c-text-2)] text-sm md:text-base leading-relaxed">
                    {content.cards.transport.lead}
                  </p>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {content.cards.transport.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[var(--c-text)]">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-[var(--c-primary)] rounded-full mt-2" />
                    <span className="text-sm md:text-base leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCardClick('transport')}
                className="w-full btn btn-secondary text-sm md:text-base flex items-center justify-center gap-2 group/btn"
              >
                {content.cards.transport.buttonText}
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Card 3: Tempo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-500 border border-white/60"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--c-primary)]/0 to-[var(--c-ocean)]/0 group-hover:from-[var(--c-primary)]/[0.02] group-hover:to-[var(--c-ocean)]/[0.02] transition-all duration-500" />
            
            <div className="relative">
              <div className="flex items-start gap-5 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[var(--c-primary)]/10 to-[var(--c-ocean)]/10 rounded-xl flex items-center justify-center text-[var(--c-primary)] shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  {content.cards.tempo.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--c-navy)] mb-3 tracking-tight">
                    {content.cards.tempo.title}
                  </h3>
                  <p className="text-[var(--c-text-2)] text-sm md:text-base leading-relaxed">
                    {content.cards.tempo.lead}
                  </p>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {content.cards.tempo.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[var(--c-text)]">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-[var(--c-primary)] rounded-full mt-2" />
                    <span className="text-sm md:text-base leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCardClick('tempo')}
                className="w-full btn btn-secondary text-sm md:text-base flex items-center justify-center gap-2 group/btn"
              >
                {content.cards.tempo.buttonText}
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Card 4: Plan B */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-500 border border-white/60"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--c-primary)]/0 to-[var(--c-ocean)]/0 group-hover:from-[var(--c-primary)]/[0.02] group-hover:to-[var(--c-ocean)]/[0.02] transition-all duration-500" />
            
            <div className="relative">
              <div className="flex items-start gap-5 mb-6">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[var(--c-primary)]/10 to-[var(--c-ocean)]/10 rounded-xl flex items-center justify-center text-[var(--c-primary)] shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  {content.cards.planB.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--c-navy)] mb-3 tracking-tight">
                    {content.cards.planB.title}
                  </h3>
                  <p className="text-[var(--c-text-2)] text-sm md:text-base leading-relaxed">
                    {content.cards.planB.lead}
                  </p>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {content.cards.planB.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[var(--c-text)]">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-[var(--c-primary)] rounded-full mt-2" />
                    <span className="text-sm md:text-base leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCardClick('planB')}
                className="w-full btn btn-secondary text-sm md:text-base flex items-center justify-center gap-2 group/btn"
              >
                {content.cards.planB.buttonText}
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mini Cases - Premium Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16"
        >
          {content.cases.map((caseItem, idx) => (
            <div
              key={idx}
              className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 border border-white/60 overflow-hidden"
            >
              {/* Subtle gradient accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--c-primary)] via-[var(--c-ocean)] to-[var(--c-primary)]" />
              
              <div className="relative space-y-4">
                <div>
                  <span className="inline-block text-xs font-semibold text-[var(--c-primary)] uppercase tracking-wider mb-2 px-2 py-1 bg-[var(--c-primary)]/5 rounded">
                    Проблема
                  </span>
                  <p className="text-sm md:text-base text-[var(--c-text)] leading-relaxed">{caseItem.problem}</p>
                </div>
                <div>
                  <span className="inline-block text-xs font-semibold text-[var(--c-ocean)] uppercase tracking-wider mb-2 px-2 py-1 bg-[var(--c-ocean)]/5 rounded">
                    Решение
                  </span>
                  <p className="text-sm md:text-base text-[var(--c-text)] leading-relaxed">{caseItem.solution}</p>
                </div>
                <div>
                  <span className="inline-block text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2 px-2 py-1 bg-emerald-50 rounded">
                    Итог
                  </span>
                  <p className="text-sm md:text-base text-[var(--c-navy)] font-semibold leading-relaxed">{caseItem.result}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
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

      {/* Modals - Premium Design */}
      <AnimatePresence>
        {openModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.15)] max-w-2xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Decorative gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--c-primary)] via-[var(--c-ocean)] to-[var(--c-primary)]" />
              
              {/* Modal Header */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-8 py-6 flex items-center justify-between z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--c-navy)] tracking-tight">
                  {content.modals[openModal].title}
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:scale-110"
                  aria-label="Закрыть"
                >
                  <X className="w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors" />
                </button>
              </div>

              {/* Modal Content - Scrollable */}
              <div className="overflow-y-auto max-h-[calc(90vh-180px)] px-8 py-8 space-y-8">
                {/* Intro */}
                <p className="text-base md:text-lg text-[var(--c-text-2)] leading-relaxed">
                  {content.modals[openModal].intro}
                </p>

                {/* Sections */}
                {content.modals[openModal].sections.map((section, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-lg md:text-xl font-bold text-[var(--c-navy)] tracking-tight">
                      {section.heading}
                    </h4>
                    <ul className="space-y-3 pl-1">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-3 group">
                          <span className="flex-shrink-0 w-2 h-2 bg-[var(--c-primary)] rounded-full mt-1.5 group-hover:scale-125 transition-transform" />
                          <span className="text-sm md:text-base text-[var(--c-text)] leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Footer Note */}
                {content.modals[openModal].footer && (
                  <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100/50 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/20 rounded-full -mr-16 -mt-16" />
                    <p className="relative text-sm md:text-base text-[var(--c-navy)] leading-relaxed">
                      <span className="font-semibold">Важно:</span> {content.modals[openModal].footer}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-gradient-to-t from-white via-white to-white/80 backdrop-blur-sm px-8 py-6 border-t border-gray-100">
                <button
                  onClick={() => {
                    handleCloseModal();
                    scrollToLead();
                  }}
                  className="w-full btn btn-primary text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {content.modals[openModal].ctaText}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}