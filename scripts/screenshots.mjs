// Takes the pictures on the work cards from the built site, so they show the
// real thing. Run `npm run screenshots` after changing how any of them looks.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const PORT = 4319;
const SITE = `http://127.0.0.1:${PORT}`;
// The cards crop their pictures to four by three.
const SIZE = { width: 1280, height: 960 };

const SHOTS = [
  { name: 'design-system', path: '/design-system/all/' },
  {
    name: 'saas-dashboard',
    path: '/demos/dashboard/',
    async prepare(page) {
      await page.getByRole('button', { name: 'Sign in' }).click();
      await page.getByRole('navigation', { name: 'Dashboard' }).waitFor();
      await page.waitForFunction(
        () => !document.querySelector('[aria-busy="true"]'),
      );
    },
  },
  { name: 'online-store', path: '/demos/store/' },
  { name: 'restaurant-website', path: '/demos/restaurant/' },
];

const server = spawn(
  process.execPath,
  [fileURLToPath(new URL('serve.mjs', import.meta.url))],
  { env: { ...process.env, PORT: String(PORT) }, stdio: 'ignore' },
);

let browser;
try {
  // Waits for the server to start answering.
  for (let tries = 0; ; tries++) {
    try {
      await fetch(SITE);
      break;
    } catch (error) {
      if (tries > 50) throw error;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  browser = await chromium.launch({ channel: 'msedge' });
  for (const { name, path, prepare } of SHOTS) {
    const page = await browser.newPage({
      viewport: SIZE,
      colorScheme: 'light',
      reducedMotion: 'reduce',
    });
    // A fixed day, so that dates and opening hours do not change the picture.
    await page.clock.setFixedTime(new Date('2026-11-27T12:00:00'));
    await page.goto(`${SITE}${path}`, { waitUntil: 'networkidle' });
    await prepare?.(page);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: fileURLToPath(
        new URL(`../public/work/${name}.jpg`, import.meta.url),
      ),
      type: 'jpeg',
      quality: 85,
    });
    console.log(`public/work/${name}.jpg`);
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
  await once(server, 'exit');
}
