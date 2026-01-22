import { MetadataRoute } from 'next'

const baseUrl = 'https://sakhalintravelgroup.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  // Define all pages with their localized versions
  const routes = [
    {
      route: '',
      priority: 1.0,
      changeFrequency: 'weekly' as const,
    },
    {
      route: '/tours/pervoe-znakomstvo',
      priority: 0.9,
      changeFrequency: 'weekly' as const,
    },
    {
      route: '/tours/comfort',
      priority: 0.9,
      changeFrequency: 'weekly' as const,
    },
    {
      route: '/tours/family',
      priority: 0.9,
      changeFrequency: 'weekly' as const,
    },
    {
      route: '/formats',
      priority: 0.8,
      changeFrequency: 'monthly' as const,
    },
    {
      route: '/privacy',
      priority: 0.3,
      changeFrequency: 'yearly' as const,
    },
  ]

  // Generate sitemap entries for both languages
  const sitemapEntries: MetadataRoute.Sitemap = []

  routes.forEach(({ route, priority, changeFrequency }) => {
    // Russian version (default, no prefix)
    sitemapEntries.push({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          'ru-RU': `${baseUrl}${route}`,
          'en-US': `${baseUrl}/en${route}`,
          'x-default': `${baseUrl}${route}`,
        },
      },
    })

    // English version
    sitemapEntries.push({
      url: `${baseUrl}/en${route}`,
      lastModified,
      changeFrequency,
      priority: priority * 0.9, // Slightly lower priority for English
      alternates: {
        languages: {
          'ru-RU': `${baseUrl}${route}`,
          'en-US': `${baseUrl}/en${route}`,
          'x-default': `${baseUrl}${route}`,
        },
      },
    })
  })

  return sitemapEntries
}
