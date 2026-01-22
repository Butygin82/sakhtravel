import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Первое знакомство с Сахалином — Семейный тур 5 дней | SakhTravel',
  description: 'Идеальный семейный тур на Сахалин для детей от 6 лет. Мыс Великан, грязевой вулкан, сивучи, термальные источники. 5 дней / 4 ночи, от 75 000 ₽.',
  keywords: ['семейный тур Сахалин', 'отдых с детьми Сахалин', 'мыс Великан', 'сивучи Сахалин', 'термальные источники'],
  openGraph: {
    title: 'Первое знакомство с Сахалином — Семейный тур',
    description: 'Идеальный старт для семей с детьми от 6 лет. Мыс Великан, грязевой вулкан, морская прогулка к сивучам.',
    type: 'website',
    locale: 'ru_RU',
    images: [
      {
        url: '/family-tours/tour-family-intro.webp',
        width: 1200,
        height: 630,
        alt: 'Семейный тур на Сахалин'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Первое знакомство с Сахалином — Семейный тур',
    description: 'Семейный тур для детей от 6 лет. 5 дней, 75 000 ₽.'
  }
};

export default function TourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
