import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

interface ScrapedRating {
  platform: string
  rating: number
  reviewCount: number
}

// Function to scrape 2GIS rating
async function scrape2GISRating(): Promise<ScrapedRating | null> {
  try {
    const url = 'https://2gis.ru/yuzhnosakhalinsk/firm/70000001029558906'
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const html = await response.text()

    // Parse rating from HTML
    // 2GIS typically has rating in meta tags or structured data
    const ratingMatch = html.match(/"ratingValue"\s*:\s*"?([0-9.]+)"?/)
    const reviewCountMatch = html.match(/"reviewCount"\s*:\s*"?(\d+)"?/)

    if (ratingMatch && reviewCountMatch) {
      return {
        platform: '2gis',
        rating: parseFloat(ratingMatch[1]),
        reviewCount: parseInt(reviewCountMatch[1], 10),
      }
    }

    // Fallback: try to extract from page content
    const altRatingMatch = html.match(/>([0-9.]+)<\/span>.*?отзыв/i)
    const altReviewMatch = html.match(/(\d+)\s*отзыв/i)

    if (altRatingMatch && altReviewMatch) {
      return {
        platform: '2gis',
        rating: parseFloat(altRatingMatch[1]),
        reviewCount: parseInt(altReviewMatch[1], 10),
      }
    }

    return null
  } catch (error) {
    console.error('Error scraping 2GIS:', error)
    return null
  }
}

// Function to scrape Yandex rating
async function scrapeYandexRating(): Promise<ScrapedRating | null> {
  try {
    const url = 'https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/'
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const html = await response.text()

    // Parse rating from HTML
    const ratingMatch = html.match(/"ratingValue"\s*:\s*"?([0-9.]+)"?/)
    const reviewCountMatch = html.match(/"reviewCount"\s*:\s*"?(\d+)"?/)

    if (ratingMatch && reviewCountMatch) {
      return {
        platform: 'yandex',
        rating: parseFloat(ratingMatch[1]),
        reviewCount: parseInt(reviewCountMatch[1], 10),
      }
    }

    return null
  } catch (error) {
    console.error('Error scraping Yandex:', error)
    return null
  }
}

export async function POST(request: Request) {
  try {
    const { platform } = await request.json()

    let scrapedData: ScrapedRating | null = null

    if (platform === '2gis' || !platform) {
      scrapedData = await scrape2GISRating()
      if (scrapedData) {
        await prisma.ratings.upsert({
          where: { platform: '2gis' },
          update: {
            rating: scrapedData.rating,
            reviewCount: scrapedData.reviewCount,
            lastUpdated: new Date(),
          },
          create: {
            id: '2gis',
            platform: '2gis',
            rating: scrapedData.rating,
            reviewCount: scrapedData.reviewCount,
          },
        })
      }
    }

    if (platform === 'yandex' || !platform) {
      const yandexData = await scrapeYandexRating()
      if (yandexData) {
        await prisma.ratings.upsert({
          where: { platform: 'yandex' },
          update: {
            rating: yandexData.rating,
            reviewCount: yandexData.reviewCount,
            lastUpdated: new Date(),
          },
          create: {
            id: 'yandex',
            platform: 'yandex',
            rating: yandexData.rating,
            reviewCount: yandexData.reviewCount,
          },
        })
        if (!scrapedData) scrapedData = yandexData
      }
    }

    if (!scrapedData) {
      return NextResponse.json(
        { success: false, error: 'Failed to scrape rating data' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Ratings updated successfully',
      data: scrapedData,
    })
  } catch (error) {
    console.error('Error updating ratings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update ratings' },
      { status: 500 }
    )
  }
}
