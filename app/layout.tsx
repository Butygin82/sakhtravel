import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

export const dynamic = 'force-dynamic'

// Premium serif font for headings
const playfair = Playfair_Display({
  subsets: ['cyrillic', 'latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

// Modern sans-serif for body text
const inter = Inter({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: 'SakhTravel — Туры на Сахалин и Курилы',
  description: 'Продуманные туры на Сахалин и Курильские острова.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'SakhTravel — Туры на Сахалин и Курилы',
    description: 'Продуманные туры на Сахалин и Курильские острова',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Preload LCP image with high priority */}
        <link 
          rel="preload" 
          href="/hero-fullscreen/epic-hero.webp" 
          as="image" 
          type="image/webp"
          fetchPriority="high"
        />
        {/* Preload logo */}
        <link rel="preload" href="/logo.webp" as="image" type="image/webp" />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://apps.abacus.ai" />
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" defer></script>
      </head>
      <body className="min-h-screen bg-white text-[#222222] font-sans">
        {children}
      </body>
    </html>
  )
}
