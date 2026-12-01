import { readFileSync } from 'node:fs';
import { Page } from '@playwright/test';
import { expect, open, settled, signIn, test } from './fixtures';

/** Signs in, then moves to a screen the way a visitor would. */
async function visit(page: Page, screen: string) {
  await open(page, '/demos/dashboard/');
  await signIn(page);
  await page
    .getByRole('navigation', { name: 'Dashboard' })
    .getByRole('link', { name: screen })
    .click();
  await expect(
    page.getByRole('heading', { level: 1, name: screen }),
  ).toBeVisible();
  await settled(page);
}

test('a failed payment can be retried', async ({ page }) => {
  await visit(page, 'Billing');
  const warning = page.getByText(/payments? failed/);
  const before = Number((await warning.innerText()).match(/\d+/)![0]);

  await page.getByRole('button', { name: 'Show failed' }).click();
  const rows = page
    .getByRole('table', { name: 'Invoices' })
    .locator('tbody tr');
  await expect(rows).toHaveCount(Math.min(before, 10));

  await rows.first().getByRole('button').click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Retry payment' }).press('Enter');
  await expect(dialog.getByRole('status')).toHaveText(/Paid/);
  await expect(dialog.getByRole('button', { name: 'Done' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(rows).toHaveCount(Math.min(before - 1, 10));
});

test('the revenue report downloads as CSV', async ({ page }) => {
  await visit(page, 'Reports');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export CSV' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('revenue-report.csv');
  const lines = readFileSync(await file.path(), 'utf8').split('\r\n');
  expect(lines[0]).toContain('Monthly recurring revenue (USD)');
  // A heading, then one line for each of the twelve months.
  expect(lines).toHaveLength(13);
  // Each month's change accounts for the difference from the month before.
  const figures = lines.slice(1).map(line => line.split(',').slice(-2));
  figures.slice(1).forEach(([net, mrr], i) => {
    expect(Number(mrr) - Number(figures[i][1])).toBe(Number(net));
  });
});

test('inviting checks the address and fills a seat', async ({ page }) => {
  await visit(page, 'Settings');
  await page.getByRole('button', { name: 'Invite someone' }).click();
  const dialog = page.getByRole('dialog');
  const email = dialog.getByRole('textbox', { name: 'Email' });
  await expect(email).toBeFocused();

  await email.fill('robin@northwind.example.com');
  await email.press('Enter');
  await expect(email).toHaveAccessibleDescription(/already in the team/);

  await email.fill('sam@northwind.example.com');
  await email.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(page.getByText('5 of 10 seats used')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Switch to Solo' }),
  ).toBeDisabled();
});

test('the only owner cannot be removed', async ({ page }) => {
  await visit(page, 'Settings');
  await expect(
    page.getByRole('button', { name: 'Remove Robin Sample' }),
  ).toBeDisabled();

  await page.getByRole('button', { name: 'Remove Casey Placeholder' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Remove' })
    .click();
  await expect(page.getByText('Casey Placeholder was removed.')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Invite someone' }),
  ).toBeFocused();
});

test('settings are checked and kept between screens', async ({ page }) => {
  await visit(page, 'Settings');
  const name = page.getByRole('textbox', { name: 'Workspace name' });
  const save = page.getByRole('button', { name: 'Save changes' });

  await name.fill('');
  await save.click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription(/Enter a workspace name/);

  await name.fill('Harbor Works');
  await save.click();
  await expect(page.getByText('Changes saved.')).toBeVisible();

  const menu = page.getByRole('navigation', { name: 'Dashboard' });
  await menu.getByRole('link', { name: 'Overview' }).click();
  await menu.getByRole('link', { name: 'Settings' }).click();
  await expect(name).toHaveValue('Harbor Works');
});
