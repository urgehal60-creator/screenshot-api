import { chromium } from 'playwright-core';

let browser = null;

async function getBrowser() {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch({
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });
  }
  return browser;
}

export async function takeScreenshot({
  url,
  width = 1280,
  height = 720,
  fullPage = false,
  format = 'png',
  quality = 80,
  waitFor = 0,
}) {
  const b = await getBrowser();
  const context = await b.newContext({
    viewport: { width, height },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  });

  try {
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

    if (waitFor > 0) {
      await page.waitForTimeout(waitFor);
    }

    const screenshotOptions = {
      fullPage,
      type: format === 'jpg' ? 'jpeg' : format,
    };

    if (format === 'jpg' || format === 'jpeg') {
      screenshotOptions.quality = quality;
    }

    const buffer = await page.screenshot(screenshotOptions);
    return buffer;
  } finally {
    await context.close();
  }
}

export async function closeBrowser() {
  if (browser) {
    await browser.close();
    browser = null;
  }
}
