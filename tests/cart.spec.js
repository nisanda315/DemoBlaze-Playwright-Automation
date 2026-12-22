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

test('TC-030 - Add Multiple Different Products to Cart', async ({ page }) => {

  const firstProduct = 'Samsung galaxy s6';
  const secondProduct = 'Nokia lumia 1520';

  // Step 1: Add first product to cart
  const res1 = await addProductToCart(page, firstProduct);
  expect(res1.dialogMessage).toBe('Product added');

  // Step 2: Navigate back to homepage and add second product
  await openHomepage(page);
  const res2 = await addProductToCart(page, secondProduct);
  expect(res2.dialogMessage).toBe('Product added');

  // Step 3: Open cart page
  await openCart(page);

  // Step 4: Verify both products are displayed in cart
  await expect(page.locator('#tbodyid')).toContainText(firstProduct);
  await expect(page.locator('#tbodyid')).toContainText(secondProduct);
  await expect(page.locator('#tbodyid tr')).toHaveCount(2);

});

test('TC-031 - Add the Same Product More Than Once', async ({ page }) => {

  const productName = 'Samsung galaxy s6';

  // Step 1: Add product to cart first time
  const res1 = await addProductToCart(page, productName);
  expect(res1.dialogMessage).toBe('Product added');

  // Step 2: Return to homepage and add same product second time
  await openHomepage(page);
  const res2 = await addProductToCart(page, productName);
  expect(res2.dialogMessage).toBe('Product added');

  // Step 3: Open cart page
  await openCart(page);

  // Step 4: Verify two rows exist for the same product
  await expect(page.locator('#tbodyid tr')).toHaveCount(2);

  // Step 5: Verify total price reflects double item price (360 * 2 = 720)
  await expect(page.locator('#totalp')).toHaveText('720');

});

test('TC-032 - Delete One Product from a Multi-Product Cart', async ({ page }) => {

  const productToDelete = 'Samsung galaxy s6';
  const productToKeep = 'Nokia lumia 1520';

  // Step 1: Add two different products
  await addProductToCart(page, productToDelete);
  await openHomepage(page);
  await addProductToCart(page, productToKeep);

  // Step 2: Open cart page
  await openCart(page);

  // Step 3: Register listeners for deleteitem and viewcart API calls
  const deletePromise = page.waitForResponse(
    response => response.url().includes('/deleteitem') && response.request().method() === 'POST'
  );
  const viewcartPromise = page.waitForResponse(
    response => response.url().includes('/viewcart') && response.request().method() === 'POST'
  );

  // Step 4: Delete the first product row
  await page.locator('#tbodyid tr', { hasText: productToDelete }).getByRole('link', { name: 'Delete' }).click();

  const [deleteResponse, viewcartResponse] = await Promise.all([
    deletePromise,
    viewcartPromise,
  ]);

  // Step 5: Verify HTTP status codes for network calls
  expect(deleteResponse.status()).toBe(200);
  expect(viewcartResponse.status()).toBe(200);

  // Step 6: Verify deleted product is removed and remaining product stays
  await expect(page.locator('#tbodyid')).not.toContainText(productToDelete);
  await expect(page.locator('#tbodyid')).toContainText(productToKeep);

  // Step 7: Verify total price updates to remaining item price (820)
  await expect(page.locator('#totalp')).toHaveText('820');

});

test('TC-033 - Open Empty Cart', async ({ page }) => {

  // Step 1: Open cart page directly without adding products
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await page.waitForURL('**/cart.html');

  // Step 2: Verify cart table is empty
  await expect(page.locator('#tbodyid tr')).toHaveCount(0);

  // Step 3: Verify total price is empty
  await expect(page.locator('#totalp')).toHaveText('');

});

test('TC-034 - Verify Total Price with Multiple Products', async ({ page }) => {

  const product1Price = 360; // Samsung galaxy s6
  const product2Price = 820; // Nokia lumia 1520
  const expectedTotal = String(product1Price + product2Price); // 1180

  // Step 1: Add product 1 ($360)
  await addProductToCart(page, 'Samsung galaxy s6');

  // Step 2: Add product 2 ($820)
  await openHomepage(page);
  await addProductToCart(page, 'Nokia lumia 1520');

  // Step 3: Open cart page
  await openCart(page);

  // Step 4: Verify calculated total price equals sum of added products
  await expect(page.locator('#totalp')).toHaveText(expectedTotal);

});
