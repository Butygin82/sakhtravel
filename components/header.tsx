'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown, Phone, Search, Mail, Globe } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation, useLocale } from '@/lib/i18n-context'
import { Link, usePathname, useRouter } from '@/lib/i18n-routing'
import Image from 'next/image'

interface RatingData {
  id: string
  platform: string
  rating: number
  reviewCount: number
  lastUpdated: string
}

// WhatsApp and Telegram icons
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
)

// Navigation structure based on SEO document
const getNavItems = (t: any) => [
  {
    label: t('nav.destinations'),
    href: '/napravleniya',
    megaMenu: {
      columns: [
        {
          title: t('destinations.sakhalin'),
          items: [
            { label: t('destinations.sakhalinSouth'), href: '/napravleniya/yuzhnyj-sakhalin' },
            { label: t('destinations.sakhalinNorth'), href: '/napravleniya/severnyj-sakhalin' },
            { label: t('destinations.moneron'), href: '/napravleniya/moneron' },
          ],
        },
        {
          title: t('destinations.kurils'),
          items: [
            { label: t('destinations.iturup'), href: '/napravleniya/iturup' },
            { label: t('destinations.kunashir'), href: '/napravleniya/kunashir' },
            { label: t('destinations.shikotan'), href: '/napravleniya/shikotan' },
            { label: t('destinations.northernKurils'), href: '/napravleniya/severnye-kurily' },
          ],
        },
        {
          title: t('destinations.comboTours'),
          items: [
            { label: t('destinations.sakhalinKurils'), href: '/napravleniya/sakhalin-kurily' },
          ],
        },
      ],
    },
  },
  {
    label: t('nav.formats'),
    href: '/formaty',
    megaMenu: {
      columns: [
        {
          title: null,
          items: [
            { label: t('formats.family'), href: '/formats/family' },
            { label: t('formats.comfort'), href: '/formats/comfort' },
            { label: t('formats.active'), href: '/formaty/aktivnye' },
          ],
        },
        {
          title: null,
          items: [
            { label: t('formats.vip'), href: '/formaty/vip' },
            { label: t('formats.mice'), href: '/formaty/mice' },
            { label: t('formats.fishing'), href: '/formaty/rybalka' },
          ],
        },
        {
          title: null,
          items: [
            { label: t('formats.expeditions'), href: '/formaty/ekspedicii' },
            { label: t('formats.jeep'), href: '/formaty/dzhip-tury' },
          ],
        },
      ],
    },
  },
  {
    label: t('nav.calendar'),
    href: '/calendar',
    megaMenu: null,
  },
  {
    label: t('nav.blog'),
    href: '/blog',
    megaMenu: null,
  },
  {
    label: t('nav.about'),
    href: '/o-kompanii',
    dropdown: [
      { label: t('about.company'), href: '/o-kompanii' },
      { label: t('about.team'), href: '/komanda' },
      { label: t('about.reviews'), href: '/otzyvy' },
      { label: t('about.faq'), href: '/faq' },
    ],
  },
]

// Language Switcher Component
function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const switchLocale = (newLocale: 'ru' | 'en') => {
    router.switchLocale(newLocale)
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2 py-1.5 text-sm font-medium text-graphite hover:text-ocean transition-colors rounded-md hover:bg-ocean/5"
        aria-label="Change language"
      >
        <Globe className="w-4 h-4" />
        <span className="uppercase">{locale}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-accent/10 py-1 min-w-[100px] z-50"
          >
            <button
              onClick={() => switchLocale('ru')}
              className={`w-full px-4 py-2 text-left text-sm hover:bg-ocean/5 transition-colors flex items-center gap-2 ${
                locale === 'ru' ? 'text-ocean font-medium' : 'text-graphite'
              }`}
            >
              <span className="text-base">🇷🇺</span> Русский
            </button>
            <button
              onClick={() => switchLocale('en')}
              className={`w-full px-4 py-2 text-left text-sm hover:bg-ocean/5 transition-colors flex items-center gap-2 ${
                locale === 'en' ? 'text-ocean font-medium' : 'text-graphite'
              }`}
            >
              <span className="text-base">🇬🇧</span> English
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Header() {
  const { t } = useTranslation()
  const locale = useLocale()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  
  const searchRef = useRef<HTMLDivElement>(null)
  const navItems = getNavItems(t)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setActiveDropdown(null)
      }
    }
    if (searchOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [searchOpen])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      document.querySelector('#tours')?.scrollIntoView({ behavior: 'smooth' })
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5 shadow-sm">
      {/* Main Header */}
      <div className={`max-w-container mx-auto px-4 transition-all duration-200 ${isScrolled ? 'py-2.5' : 'py-3'}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/logo.webp" 
              alt="SakhTravel" 
              width={120} 
              height={50} 
              className={`w-auto transition-all duration-200 ${isScrolled ? 'h-9' : 'h-11 md:h-12'}`} 
              priority 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div 
                key={item.label}
                className="relative group"
                onMouseEnter={() => (item.megaMenu || item.dropdown) && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.megaMenu || item.dropdown ? (
                  <>
                    <button
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-graphite hover:text-[#D4AF37] transition-colors"
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                    </button>
                    
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 pt-2"
                        >
                          {/* Mega Menu */}
                          {item.megaMenu && (
                            <div className="bg-white rounded-xl shadow-xl border border-accent/10 p-6 min-w-[400px]">
                              <div className="grid grid-cols-3 gap-6">
                                {item.megaMenu.columns.map((col, idx) => (
                                  <div key={idx}>
                                    {col.title && (
                                      <h4 className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-3">
                                        {col.title}
                                      </h4>
                                    )}
                                    <ul className="space-y-1.5">
                                      {col.items.map((subItem) => (
                                        <li key={subItem.label}>
                                          <Link
                                            href={subItem.href as any}
                                            className="block text-sm text-graphite hover:text-[#D4AF37] transition-colors py-1"
                                          >
                                            {subItem.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* Simple Dropdown */}
                          {item.dropdown && (
                            <div className="bg-white rounded-lg shadow-xl border border-accent/10 py-2 min-w-[200px]">
                              {item.dropdown.map((subItem) => (
                                <Link
                                  key={subItem.label}
                                  href={subItem.href as any}
                                  className="block px-4 py-2.5 text-sm text-graphite hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 transition-colors"
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={item.href as any}
                    className="px-3 py-2 text-sm font-medium text-graphite hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Right Side: Search, Lang, Contacts, CTA */}
          <div className="flex items-center gap-2 text-sm">
            {/* Search */}
            <button 
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:text-ocean transition-colors"
              aria-label={t('common.search')}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Messengers */}
            <div className="hidden md:flex items-center gap-1">
              <a 
                href="https://wa.me/74242123456" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 hover:text-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a 
                href="https://t.me/sakhtravel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 hover:text-blue-500 transition-colors"
                aria-label="Telegram"
              >
                <TelegramIcon className="w-5 h-5" />
              </a>
            </div>

            {/* Phone & CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+79241234567" className="flex items-center gap-1.5 font-medium text-accent hover:text-ocean transition-colors">
                <Phone className="w-4 h-4" />
                +7 924 123-45-67
              </a>
              <Link
                href="/#lead"
                className="btn-premium btn-premium-primary !rounded-sm !text-sm !py-2 !px-5"
              >
                {t('common.bookTour')}
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            ref={searchRef}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-t overflow-hidden"
          >
            <div className="max-w-container mx-auto px-4 py-4">
              <form onSubmit={handleSearch} className="relative flex-1 max-w-2xl mx-auto">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('common.searchPlaceholder')}
                  className="w-full px-4 py-3 pr-12 rounded-full border-2 border-accent/20 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  autoFocus
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#30495E] text-white rounded-full hover:bg-[#D4AF37] transition-colors"
                  aria-label={t('common.search')}
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-accent/10 last:border-0">
                  {item.megaMenu || item.dropdown ? (
                    <details className="group">
                      <summary className="flex items-center justify-between py-3 cursor-pointer list-none">
                        <span className="font-medium text-graphite">{item.label}</span>
                        <ChevronDown className="w-4 h-4 text-accent/60 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="pb-3 pl-4 space-y-2">
                        {item.megaMenu && item.megaMenu.columns.map((col, idx) => (
                          <div key={idx}>
                            {col.title && (
                              <p className="text-xs font-semibold text-[#D4AF37] uppercase mb-1">{col.title}</p>
                            )}
                            {col.items.map((subItem) => (
                              <Link
                                key={subItem.label}
                                href={subItem.href as any}
                                className="block py-1.5 text-sm text-graphite/80 hover:text-[#D4AF37]"
                                onClick={() => setMobileOpen(false)}
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                        {item.dropdown && item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href as any}
                            className="block py-1.5 text-sm text-graphite/80 hover:text-[#D4AF37]"
                            onClick={() => setMobileOpen(false)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      href={item.href as any}
                      className="block py-3 font-medium text-graphite hover:text-[#D4AF37]"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4">
                <Link
                  href="/#lead"
                  className="btn-premium btn-premium-primary w-full !rounded-sm text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  {t('common.bookTour')}
                </Link>
              </div>

              {/* Mobile Contacts */}
              <div className="pt-4 flex items-center justify-center gap-4">
                <a href="tel:+79241234567" className="flex items-center gap-2 text-sm text-accent">
                  <Phone className="w-4 h-4" />
                  +7 924 123-45-67
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
