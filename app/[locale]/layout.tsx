import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { LocaleProvider, Locale } from '@/lib/i18n-context'

const locales: Locale[] = ['ru', 'en']
const baseUrl = 'https://sakhalintravelgroup.com'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  
  const seoData = {
    ru: {
      title: 'Сахтрэвел — Премиум туры на Сахалин и Курилы | Официальный сайт',
      description: 'Продуманные туры на Сахалин и Курильские острова для тех, кто ценит комфорт и спокойный ритм путешествий. 15+ лет опыта, 12000+ довольных туристов.',
      keywords: 'туры на Сахалин, Курильские острова, путешествия Сахалин, туроператор Сахалин, отдых на Сахалине, экскурсии Курилы',
      ogTitle: 'Сахтрэвел — Премиум туры на Сахалин и Курилы',
      ogDescription: 'Откройте для себя красоту Сахалина и Курильских островов с опытным туроператором. Комфортные туры, уникальные маршруты.',
    },
    en: {
      title: 'SakhTravel — Premium Tours to Sakhalin & Kuril Islands | Official Site',
      description: 'Exclusive tours to Sakhalin and Kuril Islands for those who value comfort and a relaxed pace of travel. 15+ years experience, 12000+ happy tourists.',
      keywords: 'Sakhalin tours, Kuril Islands, Russia travel, Sakhalin tour operator, Sakhalin vacation, Kuril excursions',
      ogTitle: 'SakhTravel — Premium Tours to Sakhalin & Kuril Islands',
      ogDescription: 'Discover the beauty of Sakhalin and Kuril Islands with an experienced tour operator. Comfortable tours, unique routes.',
    },
  }
  
  const data = seoData[locale as keyof typeof seoData] || seoData.ru
  const canonicalUrl = locale === 'ru' ? baseUrl : `${baseUrl}/en`
  
  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    authors: [{ name: 'SakhTravel' }],
    creator: 'SakhTravel',
    publisher: 'SakhTravel',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'ru-RU': baseUrl,
        'en-US': `${baseUrl}/en`,
        'x-default': baseUrl,
      },
    },
    openGraph: {
      title: data.ogTitle,
      description: data.ogDescription,
      url: canonicalUrl,
      siteName: 'SakhTravel',
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: locale === 'ru' ? 'Туры на Сахалин и Курилы' : 'Tours to Sakhalin and Kuril Islands',
        },
      ],
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      alternateLocale: locale === 'ru' ? ['en_US'] : ['ru_RU'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.ogTitle,
      description: data.ogDescription,
      images: [`${baseUrl}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      // Add your verification codes here when you have them
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  return (
    <LocaleProvider locale={locale as Locale}>
      {children}
    </LocaleProvider>
  )
}
