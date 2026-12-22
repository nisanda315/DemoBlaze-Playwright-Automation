const { test, expect } = require('@playwright/test');
const { openHomepage, addProductToCart, openCart } = require('./helpers/test-helpers');
const { product, customerInfo } = require('./fixtures/test-data');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-011 - User should be able to complete a purchase', async ({ page }) => {

  // Step 1 & 2: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 3: Open Cart page
  await openCart(page);

  // Step 4: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name);

  // Step 5: Click Place Order
  await page.getByRole('button', { name: 'Place Order' }).click();

  // Step 6: Fill customer information
  await page.locator('#name').fill(customerInfo.name);
  await page.locator('#country').fill(customerInfo.country);
  await page.locator('#city').fill(customerInfo.city);
  await page.locator('#card').fill(customerInfo.card);
  await page.locator('#month').fill(customerInfo.month);
  await page.locator('#year').fill(customerInfo.year);

  // Step 7: Click Purchase
  await page.getByRole('button', { name: 'Purchase' }).click();

  // Step 8: Verify purchase confirmation
  await expect(page.locator('.sweet-alert h2'))
    .toHaveText('Thank you for your purchase!');

});
