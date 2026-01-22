const puppeteer = require('puppeteer');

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
    
    await page.waitForTimeout(3000);
    
    const data = await page.evaluate(() => {
      // Try to find rating in various ways
      const ratingElement = document.querySelector('[class*="rating"]');
      const reviewElement = document.querySelector('[class*="review"]');
      
      return {
        html: document.body.innerHTML.substring(0, 1000),
        rating: ratingElement ? ratingElement.textContent : null,
        reviews: reviewElement ? reviewElement.textContent : null
      };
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
    
    await page.waitForTimeout(3000);
    
    const data = await page.evaluate(() => {
      const ratingElement = document.querySelector('[class*="rating"]');
      const reviewElement = document.querySelector('[class*="review"]');
      
      return {
        html: document.body.innerHTML.substring(0, 1000),
        rating: ratingElement ? ratingElement.textContent : null,
        reviews: reviewElement ? reviewElement.textContent : null
      };
    });
    
    console.log('2GIS data:', JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error('Error scraping 2GIS:', error.message);
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

async function main() {
  console.log('Starting scraping...');
  await scrapeYandex();
  await scrape2GIS();
}

main();
