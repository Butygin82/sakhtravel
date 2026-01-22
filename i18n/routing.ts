import { defineRouting } from 'next-intl/routing'
import { createNavigation } from 'next-intl/navigation'

export const routing = defineRouting({
  locales: ['ru', 'en'],
  defaultLocale: 'ru',
  localePrefix: 'as-needed' // ru без префикса, en с префиксом /en
})

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing)
