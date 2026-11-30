import { readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { Page } from '@playwright/test';
import { expect, open, settled, signIn, test } from './fixtures';

const APP = join(__dirname, '..', 'src', 'app');

/** Every page in the app, so a new one is checked without being listed here. */
const ROUTES = readdirSync(APP, { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith('page.tsx'))
  .map(file => {
    const parts = file
      .split(sep)
      .slice(0, -1)
      // Route groups such as (site) are not part of the address.
      .filter(part => !part.startsWith('('));
    return parts.length ? `/${parts.join('/')}/` : '/';
  })
  .sort();

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** Lists what is wrong and where, which reads better than axe's own output. */
async function violations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations.flatMap(violation =>
    violation.nodes.map(
      node =>
        `${violation.id}: ${node.target.join(' ')}\n${node.failureSummary}`,
    ),
  );
}

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`${scheme} colours`, () => {
    test.use({ colorScheme: scheme });

    for (const route of ROUTES) {
      test(`${route} passes axe and fits the screen`, async ({ page }) => {
        await open(page, route);
        if (route.startsWith('/demos/dashboard/')) {
          expect.soft(await violations(page), 'sign-in screen').toEqual([]);
          await signIn(page);
          await settled(page);
        }
        expect.soft(await violations(page)).toEqual([]);

        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow, 'sideways scrolling in pixels').toBeLessThanOrEqual(0);
      });
    }

    test('form errors and open pop-ups pass axe', async ({ page }) => {
      await open(page, '/');
      await page.getByRole('button', { name: 'Send message' }).click();
      expect.soft(await violations(page), 'contact form errors').toEqual([]);
      await page.getByRole('combobox', { name: 'I’m interested in' }).click();
      expect.soft(await violations(page), 'open list').toEqual([]);

      await open(page, '/demos/restaurant/visit/');
      await page.getByRole('button', { name: /^Date/ }).click();
      expect.soft(await violations(page), 'open calendar').toEqual([]);

      await open(page, '/demos/dashboard/customers/');
      await signIn(page);
      await settled(page);
      await page.getByRole('button', { name: 'Add customer' }).click();
      expect.soft(await violations(page), 'open dialog').toEqual([]);
    });
  });
}
