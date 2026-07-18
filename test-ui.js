const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  await page.goto('http://localhost:3001/login', { waitUntil: 'networkidle2' });
  await page.type('input[type="email"]', 'test@example.com');
  await page.type('input[type="password"]', '1234567');
  await page.click('button[type="submit"]');
  await page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(e => console.log('nav error', e));
  
  console.log('Navigated to:', page.url());
  
  await page.goto('http://localhost:3001/call-logs', { waitUntil: 'networkidle2' });
  console.log('On call logs. Clicking first call...');
  
  const calls = await page.$$('tr'); // assuming rows
  if (calls.length > 1) {
     await calls[1].click();
     await new Promise(r => setTimeout(r, 2000));
     console.log('Now at:', page.url());
  } else {
     console.log('No calls found');
  }
  
  await browser.close();
})();
