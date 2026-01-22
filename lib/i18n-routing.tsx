'use client'

import NextLink from 'next/link'
import { usePathname as useNextPathname, useRouter as useNextRouter } from 'next/navigation'
import { ComponentProps, forwardRef } from 'react'
import { useLocale, Locale } from './i18n-context'

export const locales: Locale[] = ['ru', 'en']
export const defaultLocale: Locale = 'ru'

// Get locale from pathname
export function getLocaleFromPathname(pathname: string): Locale {
  const segments = pathname.split('/')
  const possibleLocale = segments[1] as Locale
  if (locales.includes(possibleLocale)) {
    return possibleLocale
  }
  return defaultLocale
}

// Remove locale prefix from pathname
export function removeLocalePrefix(pathname: string): string {
  const locale = getLocaleFromPathname(pathname)
  if (locale !== defaultLocale) {
    return pathname.replace(`/${locale}`, '') || '/'
  }
  return pathname
}

// Add locale prefix to pathname
export function addLocalePrefix(pathname: string, locale: Locale): string {
  const cleanPath = removeLocalePrefix(pathname)
  if (locale === defaultLocale) {
    return cleanPath
  }
  return `/${locale}${cleanPath === '/' ? '' : cleanPath}`
}

// Custom Link component with locale support
interface LocaleLinkProps extends Omit<ComponentProps<typeof NextLink>, 'href'> {
  href: string
  locale?: Locale
}

export const Link = forwardRef<HTMLAnchorElement, LocaleLinkProps>(
  function LocaleLink({ href, locale: propLocale, ...props }, ref) {
    const currentLocale = useLocale()
    const locale = propLocale || currentLocale
    
    // Build the localized href
    const localizedHref = addLocalePrefix(href, locale)
    
    return <NextLink ref={ref} href={localizedHref} {...props} />
  }
)

// Custom usePathname that returns path without locale prefix
export function usePathname(): string {
  const pathname = useNextPathname()
  return removeLocalePrefix(pathname)
}

// Custom useRouter with locale-aware navigation
export function useRouter() {
  const router = useNextRouter()
  const currentLocale = useLocale()
  const pathname = useNextPathname()

  return {
    ...router,
    push: (href: string, options?: { locale?: Locale }) => {
      const locale = options?.locale || currentLocale
      const localizedHref = addLocalePrefix(href, locale)
      router.push(localizedHref)
    },
    replace: (href: string, options?: { locale?: Locale }) => {
      const locale = options?.locale || currentLocale
      const localizedHref = addLocalePrefix(href, locale)
      router.replace(localizedHref)
    },
    // Switch language on current path
    switchLocale: (newLocale: Locale) => {
      const cleanPath = removeLocalePrefix(pathname)
      const newPath = addLocalePrefix(cleanPath, newLocale)
      router.replace(newPath)
    },
  }
}
