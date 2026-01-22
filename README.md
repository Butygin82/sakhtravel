# SakhTravel - Туры на Сахалин и Курилы

Премиальный туристический сайт для компании SakhTravel.

## Технологии

- **Next.js 14** - React фреймворк
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **Prisma** - ORM для PostgreSQL
- **Framer Motion** - анимации

## Установка

```bash
# 1. Клонировать репозиторий
git clone https://github.com/YOUR_USERNAME/sakhtravel.git
cd sakhtravel

# 2. Установить зависимости
yarn install

# 3. Настроить окружение
cp .env.example .env
# Отредактировать .env с реальными данными

# 4. Инициализировать базу данных
yarn prisma generate
yarn prisma db push

# 5. Запустить в режиме разработки
yarn dev
```

## Продакшен

```bash
yarn build
yarn start
```

## Структура проекта

```
├── app/              # Страницы и API роуты
├── components/       # React компоненты
├── lib/              # Утилиты и данные
├── public/           # Статические файлы
├── prisma/           # Схема базы данных
└── styles/           # Глобальные стили
```

## Деплой на VPS (Timeweb, Selectel)

```bash
# Установить Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Установить yarn и pm2
npm install -g yarn pm2

# Запустить приложение
cd /var/www/sakhtravel
yarn install
yarn build
pm2 start yarn --name "sakhtravel" -- start
pm2 save
pm2 startup
```

## Лицензия

Private - © SakhTravel 2024-2026
