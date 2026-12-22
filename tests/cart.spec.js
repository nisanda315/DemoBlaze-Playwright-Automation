const { test, expect } = require('@playwright/test');
const { openHomepage, addProductToCart, openCart } = require('./helpers/test-helpers');
const { product } = require('./fixtures/test-data');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-008 - User should be able to add product to cart', async ({ page }) => {

  // Step 1, 2, & 3: Select product, add to cart, and handle confirmation alert
  const { dialogMessage } = await addProductToCart(page, product.name);

  // Verify dialog confirmation message
  expect(dialogMessage).toBe('Product added');

});

test('TC-009 - User should be able to see added product in cart', async ({ page }) => {

  // Step 1, 2, & 3: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 4: Open Cart page
  await openCart(page);

  // Step 5: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name,  { timeout: 10000 });

});

test('TC-010 - User should be able to remove product from cart', async ({ page }) => {

  // Step 1, 2, & 3: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 4: Open Cart page
  await openCart(page);

  // Step 5: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name);

  // Step 6: Click Delete
  await page.getByRole('link', { name: 'Delete' }).click();

  // Step 7: Verify product is removed
  await expect(page.locator('#tbodyid'))
    .not.toContainText(product.name);

});

test('TC-012 - User should be able to see the correct total price in cart', async ({ page }) => {

  // Step 1, 2, & 3: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 4: Open Cart page
  await openCart(page);

  // Step 5: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name);

  // Step 6: Verify total price
  await expect(page.locator('#totalp'))
    .toHaveText(product.price);

});
