import { defineConfig, devices } from '@playwright/test';

const PORT = 4318;
// Edge comes with Windows, so no browser has to be downloaded.
const browser = { ...devices['Desktop Edge'], channel: 'msedge' };

/** Tests run against the built site in out/. `npm run test:a11y` builds it. */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    contextOptions: { reducedMotion: 'reduce' },
  },
  projects: [
    { name: 'desktop', use: browser },
    {
      name: 'phone',
      use: {
        ...browser,
        viewport: { width: 375, height: 812 },
        hasTouch: true,
        isMobile: true,
      },
      // The keyboard and task tests are about desktop use.
      testIgnore: ['keyboard.spec.ts', 'dashboard.spec.ts', 'dialog.spec.ts'],
    },
  ],
  webServer: {
    command: 'node scripts/serve.mjs',
    url: `http://127.0.0.1:${PORT}`,
    env: { PORT: String(PORT) },
  },
});
