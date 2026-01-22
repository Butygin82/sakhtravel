'use client'

import { createContext, useContext, ReactNode } from 'react'

// Import messages statically
import ruMessages from '@/messages/ru.json'
import enMessages from '@/messages/en.json'

export type Locale = 'ru' | 'en'

const messagesMap: Record<Locale, typeof ruMessages> = {
  ru: ruMessages,
  en: enMessages,
}

type Messages = typeof ruMessages

interface LocaleContextType {
  locale: Locale
  messages: Messages
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: (key: string, params?: Record<string, string | number>) => any
}

const LocaleContext = createContext<LocaleContextType | null>(null)

interface LocaleProviderProps {
  locale: Locale
  children: ReactNode
}

export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  const messages = messagesMap[locale] || messagesMap.ru

  // Translation function with nested key support - returns any value type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const t = (key: string, params?: Record<string, string | number>): any => {
    const keys = key.split('.')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let value: any = messages

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        console.warn(`Translation key not found: ${key}`)
        return key
      }
    }

    // If value is an array or object, return as-is
    if (Array.isArray(value) || (typeof value === 'object' && value !== null)) {
      return value
    }

    // If string, handle parameter replacement
    if (typeof value === 'string') {
      if (params) {
        return value.replace(/{(\w+)}/g, (_, paramKey) => {
          return params[paramKey]?.toString() || `{${paramKey}}`
        })
      }
      return value
    }

    return key
  }

  return (
    <LocaleContext.Provider value={{ locale, messages, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useTranslation must be used within a LocaleProvider')
  }
  return context
}

export function useLocale(): Locale {
  const context = useContext(LocaleContext)
  if (!context) {
    return 'ru' // Default fallback
  }
  return context.locale
}
