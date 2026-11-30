import { expect, open, settled, signIn, test } from './fixtures';

test('the skip link moves past the header', async ({ page }) => {
  await open(page, '/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('main :focus')).toHaveCount(1);
});

test('contact form errors are tied to their fields', async ({ page }) => {
  await open(page, '/');
  await page.getByRole('button', { name: 'Send message' }).press('Enter');
  const name = page.getByRole('textbox', { name: 'Name' });
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription(/Enter your name/);
});

test('a select works from the keyboard', async ({ page }) => {
  await open(page, '/');
  const select = page.getByRole('combobox', { name: 'I’m interested in' });
  const shown = select.locator('[data-shown]');
  const list = page.getByRole('listbox');

  await select.press('ArrowDown');
  await expect(list).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(list).toBeHidden();
  await expect(shown).toHaveText('Front-end development');
  await expect(select).toBeFocused();

  // Escape leaves the choice alone.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('End');
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(shown).toHaveText('Front-end development');

  // Typing jumps to a matching option.
  await page.keyboard.press('s');
  await page.keyboard.press('Enter');
  await expect(shown).toHaveText('Something else');
});

test('a date picker works from the keyboard', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-03-10T12:00:00'));
  await open(page, '/demos/restaurant/visit/');
  const field = page.getByRole('button', { name: /^Date/ });
  const calendar = page.getByRole('dialog', { name: 'Choose a date' });
  const today = calendar.getByRole('button', { name: /March 10/ });

  await field.press('Enter');
  await expect(today).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(calendar).toBeHidden();
  await expect(field).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(today).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(calendar).toBeHidden();
  await expect(field).toBeFocused();
  await expect(field).toHaveAccessibleName(/Mar.* 11/);
});

test('a dialog keeps focus and gives it back', async ({ page }) => {
  await open(page, '/demos/dashboard/customers/');
  await signIn(page);
  await settled(page);
  const opener = page.getByRole('button', { name: 'Add customer' });
  await opener.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  // Tabbing never reaches the page behind. The browser's own controls are
  // allowed, which shows up as nothing in the page having focus.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => {
      const active = document.activeElement;
      return active === document.body || !!active?.closest('dialog');
    });
    expect(inside).toBe(true);
  }

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('menu filters announce how many dishes are left', async ({ page }) => {
  await open(page, '/demos/restaurant/menu/');
  await page.getByRole('checkbox', { name: 'Vegetarian' }).press('Space');
  await expect(page.getByRole('status')).toHaveText(/Showing \d+ dish/);
});

test('a booking can be completed, and focus follows', async ({ page }) => {
  await open(page, '/demos/restaurant/visit/');
  await page
    .getByRole('button', { name: 'Fill with sample details' })
    .press('Enter');
  await page.getByRole('button', { name: 'Request table' }).press('Enter');
  await expect(
    page.getByRole('heading', { name: 'Your table is requested' }),
  ).toBeFocused();
});
