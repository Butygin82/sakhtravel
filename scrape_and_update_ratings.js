const puppeteer = require('puppeteer');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function scrapeYandex() {
  let browser;
  try {
    console.log('Launching browser for Yandex...');
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu'
      ]
    });
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    console.log('Navigating to Yandex Maps...');
    await page.goto('https://yandex.ru/maps/org/sakhtrevel/106273956118/', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    const data = await page.evaluate(() => {
      const text = document.body.innerText;
      
      // Enhanced patterns to find rating
      const patterns = [
        /Rating\s+(\d+[.,]\d+)/i,
        /Рейтинг\s+(\d+[.,]\d+)/i,
        /(\d+[.,]\d+)\s*★/,
        /(\d+[.,]\d+)\s*из\s*5/i,
        /^(\d+[.,]\d+)$/m  // Just a number on its own line
      ];
      
      let rating = null;
      for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
          rating = parseFloat(match[1].replace(',', '.'));
          if (rating >= 1 && rating <= 5) {
            break;
          }
        }
      }
      
      // Enhanced patterns to find review count
      const reviewPatterns = [
        /(\d+)\s*ratings/i,
        /(\d+)\s*отзыв/i,
        /(\d+)\s*reviews/i,
        /Reviews\s+(\d+)/i
      ];
      
      let reviewCount = null;
      for (const pattern of reviewPatterns) {
        const match = text.match(pattern);
        if (match) {
          reviewCount = parseInt(match[1]);
          break;
        }
      }
      
      return { rating, reviewCount, textSample: text.substring(0, 800) };
    });
    
    console.log('Yandex data:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error('Error scraping Yandex:', error.message);
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

async function scrape2GIS() {
  // 2GIS is blocking automated requests, so we'll return null
  // In production, you might want to use a proxy or different approach
  console.log('2GIS scraping skipped (anti-bot protection)');
  return null;
}

async function updateDatabase(platform, rating, reviewCount) {
  try {
    await prisma.ratings.upsert({
      where: { platform },
      update: {
        rating,
        reviewCount,
        lastUpdated: new Date(),
      },
      create: {
        id: platform,
        platform,
        rating,
        reviewCount,
      },
    });
    console.log(`✓ Updated ${platform}: ${rating} (${reviewCount} reviews)`);
    return true;
  } catch (error) {
    console.error(`✗ Failed to update ${platform}:`, error.message);
    return false;
  }
}

async function main() {
  const results = {
    yandex: { success: false, data: null },
    '2gis': { success: false, data: null }
  };

  // Scrape Yandex
  const yandexData = await scrapeYandex();
  if (yandexData && yandexData.rating && yandexData.reviewCount) {
    results.yandex.data = yandexData;
    results.yandex.success = await updateDatabase('yandex', yandexData.rating, yandexData.reviewCount);
  }

  // Scrape 2GIS
  const dgisData = await scrape2GIS();
  if (dgisData && dgisData.rating && dgisData.reviewCount) {
    results['2gis'].data = dgisData;
    results['2gis'].success = await updateDatabase('2gis', dgisData.rating, dgisData.reviewCount);
  }

  await prisma.$disconnect();

  console.log('\n=== FINAL RESULTS ===');
  console.log(JSON.stringify(results, null, 2));
  
  return results;
}

main().catch(console.error);
