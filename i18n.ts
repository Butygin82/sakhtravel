import { getRequestConfig } from 'next-intl/server'

// Static imports for standalone build compatibility
import ruMessages from './messages/ru.json'
import enMessages from './messages/en.json'

const messagesMap: Record<string, typeof ruMessages> = {
  ru: ruMessages,
  en: enMessages,
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  // Validate locale, fallback to default
  if (!locale || !['ru', 'en'].includes(locale)) {
    locale = 'ru'
  }

  return {
    locale,
    messages: messagesMap[locale] || messagesMap.ru
  }
})
