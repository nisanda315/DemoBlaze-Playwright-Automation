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

test('TC-035 - Open Place Order Modal', async ({ page }) => {

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();

  // Step 3: Verify modal container and header title
  await expect(page.locator('#orderModal')).toBeVisible();
  await expect(page.locator('#orderModalLabel')).toHaveText('Place order');

  // Step 4: Verify modal total price label
  await expect(page.locator('#totalm')).toContainText(product.price);

});

test('TC-036 - Complete Checkout with Valid Data', async ({ page }) => {

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.locator('#orderModal')).toBeVisible();

  // Step 3: Fill customer details
  await page.locator('#name').fill(customerInfo.name);
  await page.locator('#country').fill(customerInfo.country);
  await page.locator('#city').fill(customerInfo.city);
  await page.locator('#card').fill(customerInfo.card);
  await page.locator('#month').fill(customerInfo.month);
  await page.locator('#year').fill(customerInfo.year);

  // Step 4: Register response listener for deletecart API call
  const deletecartPromise = page.waitForResponse(
    response => response.url().includes('/deletecart') && response.request().method() === 'POST'
  );

  // Step 5: Click Purchase button
  await page.getByRole('button', { name: 'Purchase' }).click();
  const response = await deletecartPromise;

  // Step 6: Verify API response status and purchase confirmation popup
  expect(response.status()).toBe(200);
  await expect(page.locator('.sweet-alert h2')).toHaveText('Thank you for your purchase!');

});

test('TC-037 - Submit Checkout with All Fields Empty', async ({ page }) => {

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.locator('#orderModal')).toBeVisible();

  // Track if any POST /deletecart request occurs
  let deletecartRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/deletecart') && request.method() === 'POST') {
      deletecartRequestSent = true;
    }
  });

  // Step 3: Register dialog listener before clicking Purchase
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 4: Click Purchase without filling fields
  await page.getByRole('button', { name: 'Purchase' }).click();
  const dialogMessage = await dialogPromise;

  // Step 5: Verify client-side validation alert message
  expect(dialogMessage).toBe('Please fill out Name and Creditcard.');

  // Step 6: Verify no deletecart API call was dispatched and modal remains open
  expect(deletecartRequestSent).toBe(false);
  await expect(page.locator('#orderModal')).toBeVisible();

});

test('TC-038 - Submit Checkout with Some Fields Empty', async ({ page }) => {

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.locator('#orderModal')).toBeVisible();

  // Step 3: Fill name only and leave credit card empty
  await page.locator('#name').fill(customerInfo.name);

  let deletecartRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/deletecart') && request.method() === 'POST') {
      deletecartRequestSent = true;
    }
  });

  // Step 4: Register dialog listener before clicking Purchase
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 5: Click Purchase
  await page.getByRole('button', { name: 'Purchase' }).click();
  const dialogMessage = await dialogPromise;

  // Step 6: Verify alert message
  expect(dialogMessage).toBe('Please fill out Name and Creditcard.');

  // Step 7: Verify no deletecart API call was dispatched and modal remains open
  expect(deletecartRequestSent).toBe(false);
  await expect(page.locator('#orderModal')).toBeVisible();

});

test('TC-039 - Verify Checkout Rejects Whitespace-Only Name', async ({ page }) => {

  const whitespaceName = '   ';

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.locator('#orderModal')).toBeVisible();

  // Track if any POST /deletecart request is sent
  let deletecartRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/deletecart') && request.method() === 'POST') {
      deletecartRequestSent = true;
    }
  });

  // Step 3: Fill Name with whitespace only and fill remaining required fields with valid data
  await page.locator('#name').fill(whitespaceName);
  await page.locator('#country').fill(customerInfo.country);
  await page.locator('#city').fill(customerInfo.city);
  await page.locator('#card').fill(customerInfo.card);
  await page.locator('#month').fill(customerInfo.month);
  await page.locator('#year').fill(customerInfo.year);

  // Step 4: Click Purchase button
  await page.getByRole('button', { name: 'Purchase' }).click();

  // Step 5: Expected Behavior Validation
  // Whitespace-only input in the Name field should be treated as invalid.
  // The purchase must be rejected, the modal must remain open, and no /deletecart request should be sent.
  expect(deletecartRequestSent).toBe(false);
  await expect(page.locator('.sweet-alert')).not.toBeVisible();
  await expect(page.locator('#orderModal')).toBeVisible();

});

test('TC-040 - Close Place Order Modal Without Completing Purchase', async ({ page }) => {

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.locator('#orderModal')).toBeVisible();

  // Track if any POST /deletecart request occurs when closing modal
  let deletecartRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/deletecart') && request.method() === 'POST') {
      deletecartRequestSent = true;
    }
  });

  // Step 3: Click Close button
  await page.locator('#orderModal button').filter({ hasText: 'Close' }).click();

  // Step 4: Verify modal is hidden and no deletecart API call occurred
  await expect(page.locator('#orderModal')).not.toBeVisible();
  expect(deletecartRequestSent).toBe(false);

});

test('TC-052 - Verify Checkout Rejects Excessively Long Input', async ({ page }) => {

  const longName = 'A'.repeat(500);
  const longCountry = 'B'.repeat(500);
  const longCity = 'C'.repeat(500);

  // Step 1: Add product and navigate to cart
  await addProductToCart(page, product.name);
  await openCart(page);

  // Step 2: Click Place Order button
  await page.getByRole('button', { name: 'Place Order' }).click();
  await expect(page.locator('#orderModal')).toBeVisible();

  // Track if any POST /deletecart request is sent
  let deletecartRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/deletecart') && request.method() === 'POST') {
      deletecartRequestSent = true;
    }
  });

  // Step 3: Fill inputs with 500-character strings and fill remaining fields with valid data
  await page.locator('#name').fill(longName);
  await page.locator('#country').fill(longCountry);
  await page.locator('#city').fill(longCity);
  await page.locator('#card').fill(customerInfo.card);
  await page.locator('#month').fill(customerInfo.month);
  await page.locator('#year').fill(customerInfo.year);

  // Step 4: Click Purchase button
  await page.getByRole('button', { name: 'Purchase' }).click();

  // Step 5: Expected Behavior Validation
  // Excessively long inputs (500 characters) in Name, Country, and City fields should be rejected.
  // The purchase must be rejected, the modal must remain open, and no /deletecart request should be sent.
  expect(deletecartRequestSent).toBe(false);
  await expect(page.locator('.sweet-alert')).not.toBeVisible();
  await expect(page.locator('#orderModal')).toBeVisible();

});
