import AxeBuilder from '@axe-core/playwright';
import { Page } from '@playwright/test';
import { expect, open, settled, signIn, test } from './fixtures';

const BRANDS = ['Acme Metrics', 'Harborline', 'Fernway', 'Emberly'];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function violations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations.flatMap(violation =>
    violation.nodes.map(
      node =>
        `${violation.id}: ${node.target.join(' ')}\n${node.failureSummary}`,
    ),
  );
}

const choose = async (page: Page, brand: string) => {
  await page.getByRole('combobox', { name: 'Preview a brand' }).click();
  await page.getByRole('option', { name: brand }).click();
};

const go = async (page: Page, screen: string) => {
  await page
    .getByRole('navigation', { name: 'Dashboard' })
    .getByRole('link', { name: screen })
    .click();
  await expect(
    page.getByRole('heading', { level: 1, name: screen }),
  ).toBeVisible();
  await settled(page);
};

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`${scheme} colours`, () => {
    test.use({ colorScheme: scheme });

    for (const brand of BRANDS) {
      test(`${brand} passes axe on every kind of screen`, async ({ page }) => {
        await open(page, '/demos/dashboard/');
        await signIn(page);
        await choose(page, brand);
        for (const screen of ['Overview', 'Billing', 'Settings']) {
          await go(page, screen);
          expect.soft(await violations(page), screen).toEqual([]);
        }
        await page.getByRole('button', { name: 'Invite someone' }).click();
        expect.soft(await violations(page), 'dialog').toEqual([]);
        await page.keyboard.press('Escape');

        await page.getByRole('button', { name: 'Sign out' }).click();
        await expect(
          page.getByRole('heading', { name: `Sign in to ${brand}` }),
        ).toBeVisible();
        expect.soft(await violations(page), 'sign-in').toEqual([]);

        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow, 'sideways scrolling in pixels').toBeLessThanOrEqual(0);
      });
    }
  });
}

test('a brand changes the name and colours everywhere', async ({ page }) => {
  await open(page, '/demos/dashboard/');
  await signIn(page);
  await go(page, 'Settings');
  const heading = page.getByRole('heading', { level: 1 });
  const colour = () =>
    heading.evaluate(
      element =>
        getComputedStyle(element.closest('.dashboard')!).backgroundColor,
    );
  const before = await colour();

  const choice = page.getByRole('button', { name: 'Harborline' });
  await choice.click();
  await expect(choice).toHaveAttribute('aria-pressed', 'true');
  expect(await colour()).not.toBe(before);

  await page.getByRole('textbox', { name: 'Product name' }).fill('Tidewater');
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(
    page.getByRole('heading', { name: 'Sign in to Tidewater' }),
  ).toBeVisible();
});
