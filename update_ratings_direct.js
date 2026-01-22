const { PrismaClient } = require('@prisma/client');
const puppeteer = require('puppeteer');

const prisma = new PrismaClient();

async function scrapeYandex() {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    await page.goto('https://yandex.ru/maps/org/sakhtrevel/106273956118/reviews/', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const data = await page.evaluate(() => {
      // Try multiple selectors for rating
      let rating = null;
      let reviewCount = null;
      
      // Look for structured data
      const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      for (const script of scripts) {
        try {
          const json = JSON.parse(script.textContent);
          if (json.aggregateRating) {
            rating = parseFloat(json.aggregateRating.ratingValue);
            reviewCount = parseInt(json.aggregateRating.reviewCount);
            break;
          }
        } catch (e) {}
      }
      
      // Fallback: look in page content
      if (!rating) {
        const ratingText = document.body.innerText.match(/(\d+[.,]\d+)\s*★/);
        if (ratingText) rating = parseFloat(ratingText[1].replace(',', '.'));
        
        const reviewText = document.body.innerText.match(/(\d+)\s*отзыв/i);
        if (reviewText) reviewCount = parseInt(reviewText[1]);
      }
      
      return { rating, reviewCount };
    });
    
    if (data.rating && data.reviewCount) {
      return {
        platform: 'yandex',
        rating: data.rating,
        reviewCount: data.reviewCount
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error scraping Yandex:', error.message);
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

async function scrape2GIS() {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    await page.goto('https://2gis.ru/yuzhnosakhalinsk/firm/70000001029558906', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const data = await page.evaluate(() => {
      let rating = null;
      let reviewCount = null;
      
      // Look for structured data
      const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      for (const script of scripts) {
        try {
          const json = JSON.parse(script.textContent);
          if (json.aggregateRating) {
            rating = parseFloat(json.aggregateRating.ratingValue);
            reviewCount = parseInt(json.aggregateRating.reviewCount);
            break;
          }
        } catch (e) {}
      }
      
      // Fallback: look in page content
      if (!rating) {
        const ratingText = document.body.innerText.match(/(\d+[.,]\d+)\s*★/);
        if (ratingText) rating = parseFloat(ratingText[1].replace(',', '.'));
        
        const reviewText = document.body.innerText.match(/(\d+)\s*отзыв/i);
        if (reviewText) reviewCount = parseInt(reviewText[1]);
      }
      
      return { rating, reviewCount };
    });
    
    if (data.rating && data.reviewCount) {
      return {
        platform: '2gis',
        rating: data.rating,
        reviewCount: data.reviewCount
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error scraping 2GIS:', error.message);
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

async function updateDatabase(data) {
  if (!data) return false;
  
  try {
    await prisma.rating.upsert({
      where: { platform: data.platform },
      update: {
        rating: data.rating,
        reviewCount: data.reviewCount,
        lastUpdated: new Date(),
      },
      create: {
        platform: data.platform,
        rating: data.rating,
        reviewCount: data.reviewCount,
      },
    });
    return true;
  } catch (error) {
    console.error(`Error updating database for ${data.platform}:`, error.message);
    return false;
  }
}

async function main() {
  const results = {
    yandex: null,
    dgis: null
  };
  
  console.log('Scraping Yandex...');
  const yandexData = await scrapeYandex();
  if (yandexData) {
    const updated = await updateDatabase(yandexData);
    results.yandex = { ...yandexData, updated };
  }
  
  console.log('Scraping 2GIS...');
  const dgisData = await scrape2GIS();
  if (dgisData) {
    const updated = await updateDatabase(dgisData);
    results.dgis = { ...dgisData, updated };
  }
  
  await prisma.$disconnect();
  
  // Output results as JSON for the shell script to parse
  console.log('RESULTS:', JSON.stringify(results));
  
  // Exit with error if both failed
  if (!results.yandex && !results.dgis) {
    process.exit(1);
  }
}

main().catch(console.error);
