import { Page } from '@playwright/test';
import { expect, open, signIn, test } from './fixtures';

/** The page's own background colour, which says which scheme is shown. */
const background = (page: Page) =>
  page
    .locator('main')
    .first()
    .evaluate(main => {
      for (let element: Element | null = main; element;) {
        const colour = getComputedStyle(element).backgroundColor;
        if (colour !== 'rgba(0, 0, 0, 0)') return colour;
        element = element.parentElement;
      }
      return '';
    });

const toggle = (page: Page) =>
  page.getByRole('button', { name: 'Dark mode' }).first();

const SITES = [
  '/',
  '/design-system/',
  '/demos/restaurant/',
  '/demos/store/',
  '/demos/dashboard/',
];

for (const path of SITES) {
  test(`${path} switches colours and remembers the choice`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await open(page, path);
    await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
    const light = await background(page);

    await toggle(page).click();
    await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
    const dark = await background(page);
    expect(dark).not.toBe(light);

    await page.reload({ waitUntil: 'networkidle' });
    await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
    expect(await background(page)).toBe(dark);

    // Choosing what the device uses goes back to following it.
    await toggle(page).click();
    expect(await background(page)).toBe(light);
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
    expect(await background(page)).toBe(dark);
  });
}

test('a saved choice applies to every site', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await open(page, '/');
  await toggle(page).click();
  for (const path of SITES) {
    await open(page, path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  }
  // The signed-in dashboard has its own toggle.
  await signIn(page);
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
});

test('the saved choice is applied before the page scripts run', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('color-scheme', 'dark'));
  await page.route('**/*.js', route => route.abort());
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
