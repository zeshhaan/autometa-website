// Renders scripts/og/og.html to public/og.png at 1200x630.
// Needs Playwright with Chromium: `npm i --no-save playwright && npx playwright install chromium`,
// then run `node scripts/og/render.cjs` from the repo root.
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const html = pathToFileURL(path.join(__dirname, 'og.html')).href;
  const out = path.join(__dirname, '../../public/og.png');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: 'png' });
  await browser.close();
  console.log(`Wrote ${out}`);
})();
