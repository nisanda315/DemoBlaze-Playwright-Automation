const { test, expect } = require('@playwright/test');
const { openHomepage } = require('./helpers/test-helpers');
const { product } = require('./fixtures/test-data');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-007 - User should be able to view product details', async ({ page }) => {

  // Step 1: Click product link
  await page.getByRole('link', { name: product.name }).click();

  // Step 2: Verify product detail page
  await expect(page.locator('.name')).toHaveText(product.name);

  // Step 3: Verify product price is visible
  await expect(page.locator('.price-container')).toBeVisible();

});
