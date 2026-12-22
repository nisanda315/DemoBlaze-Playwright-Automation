const { test, expect } = require('@playwright/test');
const { openHomepage, addProductToCart } = require('./helpers/test-helpers');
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

test('TC-027 - Verify Product Detail Information', async ({ page }) => {

  // Step 1: Click product link
  await page.getByRole('link', { name: product.name }).click();

  // Step 2: Verify product title
  await expect(page.locator('.name')).toHaveText(product.name);

  // Step 3: Verify price container
  await expect(page.locator('.price-container')).toBeVisible();
  await expect(page.locator('.price-container')).toContainText(`$${product.price}`);

  // Step 4: Verify product description
  await expect(page.locator('#more-information')).toBeVisible();
  await expect(page.locator('#more-information p')).not.toBeEmpty();

  // Step 5: Verify Add to cart button is visible
  await expect(page.getByRole('link', { name: 'Add to cart' })).toBeVisible();

});

test('TC-028 - Verify Product Image Is Visible', async ({ page }) => {

  // Step 1: Click product link
  await page.getByRole('link', { name: product.name }).click();

  // Step 2: Locate product image
  const productImage = page.locator('.item.active img');
  await expect(productImage).toBeVisible();

  // Step 3: Verify image src attribute
  const imageSrc = await productImage.getAttribute('src');
  expect(imageSrc).toBeTruthy();

  // Step 4: Verify image renders cleanly in browser
  const isImageLoaded = await productImage.evaluate(img => img.naturalWidth > 0);
  expect(isImageLoaded).toBe(true);

});

test('TC-029 - Add a Product from a Different Category to Cart', async ({ page }) => {

  const laptopName = 'Sony vaio i5';

  // Step 1 & 2: Select Laptop product and add to cart
  const { dialogMessage, response } = await addProductToCart(page, laptopName);

  // Step 3: Verify confirmation alert and API response status
  expect(dialogMessage).toBe('Product added');
  expect(response.status()).toBe(200);

});
