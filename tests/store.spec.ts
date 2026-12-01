import { expect, fillCart, open, test } from './fixtures';

const SHOP = '/demos/store/';

test('filters narrow the shop and can be cleared', async ({ page }) => {
  await open(page, SHOP);
  const count = page.getByRole('status');
  await expect(count).toHaveText('8 products');

  await page.getByRole('group').getByText('Tableware').click();
  await expect(count).toHaveText('3 products');
  await page.getByRole('checkbox', { name: 'In stock only' }).check();
  await expect(count).toHaveText('2 products');

  await page.getByRole('searchbox', { name: 'Search' }).fill('linen');
  await expect(
    page.getByRole('heading', { name: 'Nothing matches' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(count).toHaveText('8 products');
});

test('products can be sorted by price', async ({ page }) => {
  await open(page, SHOP);
  await page.getByRole('combobox', { name: 'Sort by' }).click();
  await page.getByRole('option', { name: 'Price, low to high' }).click();
  await expect(page.locator('main li h2').first()).toHaveText('Beeswax candle');
});

test('the cart keeps what was added, up to the stock', async ({ page }) => {
  await open(page, `${SHOP}products/brass-candle-holder/`);
  const quantity = page.getByRole('spinbutton', { name: 'Quantity' });
  await quantity.fill('9');
  await quantity.press('Tab');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  // Only three are in stock.
  const drawer = page.getByRole('dialog', { name: 'Your cart' });
  await expect(drawer.getByRole('status')).toContainText('Added 3 ×');
  await expect(drawer.getByRole('link', { name: 'Check out' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(
    page.getByRole('button', { name: 'All in your cart' }),
  ).toBeDisabled();

  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('link', { name: 'Cart (3)' }).click();
  await expect(
    page.getByRole('list', { name: 'Items in your cart' }),
  ).toContainText('$108');

  await page
    .getByRole('button', { name: /^Remove Brass candle holder/ })
    .click();
  await expect(
    page.getByRole('heading', { name: 'Your cart is empty' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Your cart', exact: true }),
  ).toBeFocused();
});

test('a larger choice costs more, in the cart too', async ({ page }) => {
  await open(page, `${SHOP}products/stoneware-mug/`);
  await page.getByRole('combobox', { name: 'Capacity' }).click();
  await page.getByRole('option', { name: /^350 ml/ }).click();
  await expect(page.locator('main')).toContainText('$28');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'View cart' }).click();
  await expect(
    page.getByRole('list', { name: 'Items in your cart' }),
  ).toContainText('350 ml, $28 each');
});

test('the cart beside the page can be used and closed', async ({ page }) => {
  await open(page, `${SHOP}products/serving-board/`);
  const add = page.getByRole('button', { name: 'Add to cart' });
  const drawer = page.getByRole('dialog', { name: 'Your cart' });

  await add.click();
  await drawer.getByRole('button', { name: 'Keep shopping' }).click();
  await expect(drawer).toBeHidden();
  await expect(add).toBeFocused();

  // Pressing the page beside it closes it too, but pressing inside does not.
  await add.click();
  await drawer.getByRole('heading', { name: 'Your cart' }).click();
  await expect(drawer).toBeVisible();
  await page.mouse.click(10, 300);
  await expect(drawer).toBeHidden();

  await add.click();
  await drawer.getByRole('button', { name: /^Remove/ }).click();
  await expect(drawer).toContainText('Your cart is empty.');
  await expect(
    drawer.getByRole('button', { name: 'Keep shopping' }),
  ).toBeFocused();
});

test('a sold out product cannot be added', async ({ page }) => {
  await open(page, `${SHOP}products/bud-vase/`);
  await expect(page.getByRole('button', { name: 'Sold out' })).toBeDisabled();
});

test('something unreadable in storage is ignored', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('store-cart', '{oops'));
  await open(page, `${SHOP}cart/`);
  await expect(
    page.getByRole('heading', { name: 'Your cart is empty' }),
  ).toBeVisible();
});

test('an order can be placed, and the cart empties', async ({ page }) => {
  await fillCart(page);
  await open(page, `${SHOP}checkout/`);
  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(page.getByRole('textbox', { name: 'Email' })).toBeFocused();

  await page.getByRole('button', { name: 'Fill with sample details' }).click();
  // $76 of goods earns free standard delivery; express does not.
  const order = page.locator('section', { hasText: 'Your order' });
  await expect(order).toContainText('Free');
  await page.getByRole('combobox', { name: 'Method' }).click();
  await page.getByRole('option', { name: /^Express/ }).click();
  await expect(order).toContainText('$90');

  await page.getByRole('button', { name: 'Place order' }).click();
  await expect(
    page.getByRole('heading', { name: 'Thank you, Sam' }),
  ).toBeFocused();
  await expect(
    page.getByRole('link', { name: 'Cart', exact: true }),
  ).toBeVisible();
});

test('collecting needs no address', async ({ page }) => {
  await fillCart(page);
  await open(page, `${SHOP}checkout/`);
  await page.getByRole('combobox', { name: 'Method' }).click();
  await page.getByRole('option', { name: /^Collect/ }).click();
  await expect(
    page.getByRole('textbox', { name: 'Street address' }),
  ).toHaveCount(0);
});
