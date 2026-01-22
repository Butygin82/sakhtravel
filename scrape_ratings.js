const puppeteer = require('puppeteer');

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
    
    await page.waitForTimeout(5000);
    
    const data = await page.evaluate(() => {
      const text = document.body.innerText;
      console.log('Page text sample:', text.substring(0, 500));
      
      // Try to find rating patterns
      const patterns = [
        /(\d+[.,]\d+)\s*★/,
        /Рейтинг[:\s]+(\d+[.,]\d+)/i,
        /(\d+[.,]\d+)\s*из\s*5/i
      ];
      
      let rating = null;
      for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
          rating = parseFloat(match[1].replace(',', '.'));
          break;
        }
      }
      
      // Try to find review count
      const reviewPatterns = [
        /(\d+)\s*отзыв/i,
        /(\d+)\s*reviews/i
      ];
      
      let reviewCount = null;
      for (const pattern of reviewPatterns) {
        const match = text.match(pattern);
        if (match) {
          reviewCount = parseInt(match[1]);
          break;
        }
      }
      
      return { rating, reviewCount, textSample: text.substring(0, 500) };
    });
    
    console.log('Yandex data:', data);
    return data;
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
    console.log('Launching browser for 2GIS...');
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
    
    console.log('Navigating to 2GIS...');
    await page.goto('https://2gis.ru/yuzhnosakhalinsk/firm/70000001029558906', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    
    await page.waitForTimeout(5000);
    
    const data = await page.evaluate(() => {
      const text = document.body.innerText;
      console.log('Page text sample:', text.substring(0, 500));
      
      // Try to find rating patterns
      const patterns = [
        /(\d+[.,]\d+)\s*★/,
        /Рейтинг[:\s]+(\d+[.,]\d+)/i,
        /(\d+[.,]\d+)\s*из\s*5/i
      ];
      
      let rating = null;
      for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
          rating = parseFloat(match[1].replace(',', '.'));
          break;
        }
      }
      
      // Try to find review count
      const reviewPatterns = [
        /(\d+)\s*отзыв/i,
        /(\d+)\s*reviews/i
      ];
      
      let reviewCount = null;
      for (const pattern of reviewPatterns) {
        const match = text.match(pattern);
        if (match) {
          reviewCount = parseInt(match[1]);
          break;
        }
      }
      
      return { rating, reviewCount, textSample: text.substring(0, 500) };
    });
    
    console.log('2GIS data:', data);
    return data;
  } catch (error) {
    console.error('Error scraping 2GIS:', error.message);
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

async function main() {
  const yandex = await scrapeYandex();
  const dgis = await scrape2GIS();
  
  console.log('\n=== FINAL RESULTS ===');
  console.log('Yandex:', JSON.stringify(yandex));
  console.log('2GIS:', JSON.stringify(dgis));
}

main().catch(console.error);
