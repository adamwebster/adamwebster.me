import { test as base, expect, Page } from '@playwright/test';

/** Nothing leaves this computer, so no test can send the contact form. */
export const test = base.extend({
  context: async ({ context, baseURL }, run) => {
    await context.route(
      url => url.origin !== baseURL,
      route => route.abort(),
    );
    await run(context);
  },
});

export { expect };

/** Opens a page and waits until it is ready to be used. */
export async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'networkidle' });
}

export async function signIn(page: Page) {
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(
    page.getByRole('navigation', { name: 'Dashboard' }),
  ).toBeVisible();
}

/** Puts a few things in the store's cart before its pages are opened. */
export async function fillCart(page: Page) {
  await page.addInitScript(() =>
    localStorage.setItem(
      'store-cart',
      JSON.stringify([
        { slug: 'stoneware-mug', choice: '250 ml', quantity: 2 },
        { slug: 'linen-napkins', choice: '35 cm', quantity: 1 },
      ]),
    ),
  );
}

/** Waits for the dashboard's pretend data to arrive. */
export async function settled(page: Page) {
  await expect(page.locator('[aria-busy="true"]')).toHaveCount(0);
}
