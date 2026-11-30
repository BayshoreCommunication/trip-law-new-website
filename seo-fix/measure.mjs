// Measure scrollHeight + per-section heights for SEO-service pages.
// Usage: node measure.mjs <baseURL> <outPath> [route ...]
import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

// This runtime may drop the script path from process.argv; normalize.
const rawArgs = process.argv[1] && process.argv[1].endsWith('measure.mjs')
  ? process.argv.slice(2)
  : process.argv.slice(1);
const [base, outPath, ...routeArgs] = rawArgs;

let routes = routeArgs;
if (routes.length === 0) {
  const dir = path.join(process.cwd(), 'app', '(seo-service)');
  routes = fs.readdirSync(dir).filter((r) =>
    fs.existsSync(path.join(dir, r, 'page.js'))
  );
}

const failedRequests = [];
const results = [];

async function measureRoute(browser, route) {
  for (const viewport of [
    { name: 'mobile-412', width: 412, height: 915 },
    { name: 'desktop-1366', width: 1366, height: 768 },
  ]) {
    const url = `${base}/${route}`;
    console.log(`navigating: ${JSON.stringify(url)}`);
    const page = await browser.newPage();
    await page.setViewport({ width: viewport.width, height: viewport.height });
    page.on('requestfailed', (req) =>
      failedRequests.push({ route, vp: viewport.name, url: req.url(), err: req.failure()?.errorText })
    );
    page.on('response', (res) => {
      if (res.status() >= 400) failedRequests.push({ route, vp: viewport.name, url: res.url(), status: res.status() });
    });
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 120000 });
    // Wait until real content is laid out
    for (let i = 0; i < 60; i++) {
      const ok = await page.evaluate(
        () =>
          document.querySelectorAll('section').length > 3 &&
          document.body.scrollHeight > window.innerHeight * 1.5
      );
      if (ok) break;
      await new Promise((r) => setTimeout(r, 1000));
    }
    await new Promise((r) => setTimeout(r, 2000));

    const data = await page.evaluate(() => {
      const sections = [...document.querySelectorAll('section, footer, nav')]
        .map((s) => ({
          tag: s.tagName.toLowerCase(),
          cls: (s.className || '').toString().slice(0, 80),
          h: Math.round(s.getBoundingClientRect().height),
        }))
        .filter((s) => s.h > 400)
        .sort((a, b) => b.h - a.h)
        .slice(0, 12);
      return {
        scrollHeight: document.body.scrollHeight,
        sections,
        imgCount: document.images.length,
        brokenImgs: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      };
    });
    results.push({ route, viewport: viewport.name, httpStatus: resp.status(), ...data });
    console.log(`${route} [${viewport.name}] scrollHeight=${data.scrollHeight} sections=${data.sections.length} imgs=${data.imgCount} broken=${data.brokenImgs.length}`);
    await page.close();
  }
}

for (const route of routes) {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
  });
  try {
    await measureRoute(browser, route);
  } catch (e) {
    console.log(`ERROR measuring ${route}: ${String(e).slice(0, 200)}`);
  } finally {
    await browser.close();
  }
}

fs.writeFileSync(outPath, JSON.stringify({ results, failedRequests }, null, 2));
console.log(`done. failed requests: ${failedRequests.length}`);
if (failedRequests.length) console.log(JSON.stringify(failedRequests.slice(0, 20), null, 1));
