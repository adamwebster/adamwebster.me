import { Page } from '@playwright/test';
import { expect, open, test } from './fixtures';

// The other tests ask for reduced motion; these are about the movement.
test.use({ contextOptions: { reducedMotion: 'no-preference' } });

/** Pauses every movement and says where each starts and ends. */
const movements = (page: Page) =>
  page.evaluate(() =>
    document.getAnimations().flatMap(animation => {
      const effect = animation.effect as KeyframeEffect;
      const target = effect.target as HTMLElement;
      if (!target.matches('.ds-dialog') || effect.pseudoElement) return [];
      animation.pause();
      const frames = effect.getKeyframes();
      return [
        {
          ghost: target.matches('.ds-dialog-ghost'),
          from: String(frames[0].transform),
          to: String(frames.at(-1)!.transform),
        },
      ];
    }),
  );

const finish = (page: Page) =>
  page.evaluate(() => document.getAnimations().forEach(a => a.finish()));

/** How far a transform like the dialog's moves it sideways and down. */
const offset = (transform: string) =>
  transform
    .match(/translate\(([-\d.]+)px, ([-\d.]+)px\)/)!
    .slice(1)
    .map(Number);

test('a dialog grows from its button and returns to it', async ({ page }) => {
  await open(page, '/design-system/dialog/');
  const opener = page.getByRole('button', { name: 'Add customer' }).first();
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const [opening] = await movements(page);
  await finish(page);

  const from = (await opener.boundingBox())!;
  const to = (await dialog.boundingBox())!;
  const expected = [
    from.x + from.width / 2 - (to.x + to.width / 2),
    from.y + from.height / 2 - (to.y + to.height / 2),
  ];
  offset(opening.from).forEach((value, i) =>
    expect(value).toBeCloseTo(expected[i], 0),
  );

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  const closing = (await movements(page)).find(m => m.ghost)!;
  offset(closing.to).forEach((value, i) =>
    expect(value).toBeCloseTo(expected[i], 0),
  );
  // The page is usable again while the picture is still moving.
  await expect(opener).toBeFocused();
  await finish(page);
  await expect(page.locator('.ds-dialog-ghost')).toHaveCount(0);
  await expect(page.locator('.ds-dialog-shade')).toHaveCount(0);

  // The same the second time round.
  await opener.press('Enter');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(opener).toBeFocused();
  await expect(page.locator('.ds-dialog-ghost')).toHaveCount(0);
});

test('a drawer slides in from the edge and out again', async ({ page }) => {
  await open(page, '/design-system/dialog/');
  const opener = page.getByRole('button', { name: 'Show filters' });
  await opener.click();
  const dialog = page.getByRole('dialog', { name: 'Filters' });
  await expect(dialog).toBeVisible();
  const [opening] = await movements(page);
  expect(opening.from).toBe('translateX(100%)');
  await finish(page);

  const box = (await dialog.boundingBox())!;
  const { width, height } = page.viewportSize()!;
  expect(box.x + box.width).toBeCloseTo(width, 0);
  expect(box.height).toBeCloseTo(height, 0);

  await page.keyboard.press('Escape');
  const closing = (await movements(page)).find(m => m.ghost)!;
  expect(closing.to).toBe('translateX(100%)');
  await expect(opener).toBeFocused();
  await finish(page);
  await expect(page.locator('.ds-dialog-ghost')).toHaveCount(0);
});

test('reduced motion opens and closes with no movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, '/design-system/dialog/');
  await page.getByRole('button', { name: 'Add customer' }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await movements(page)).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(page.locator('.ds-dialog-ghost')).toHaveCount(0);
});
