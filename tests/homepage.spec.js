
const { test, expect } = require('@playwright/test');
const { openHomepage, login, addProductToCart, openCart } = require('./helpers/test-helpers');
const { validUser, invalidUser, product, customerInfo } = require('./fixtures/test-data');

test('TC-001 - User should be able to open Demoblaze homepage', async ({ page }) => {

  // Step 1: Navigate to homepage
  await openHomepage(page);

  // Step 2: Verify page title
  await expect(page).toHaveTitle(/STORE/);

  // Step 3: Verify product catalog is visible
  await expect(page.locator('#tbodyid')).toBeVisible();

  // Step 4: Verify at least one product is displayed
  await expect(page.locator('#tbodyid .card').first()).toBeVisible();

});

test('TC-002 - User should be able to open Login modal', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2: Click Login button
  await page.getByRole('link', { name: 'Log in' }).click();

  // Step 3: Verify Login modal is visible
  await expect(page.locator('#logInModal')).toBeVisible();

});

test('TC-003 - User should be able to login with valid credentials', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2: Login with valid credentials
  await login(page, validUser.username, validUser.password);

  // Step 3: Verify successful login
  await expect(page.locator('#nameofuser')).toContainText(`Welcome ${validUser.username}`);

});

test('TC-004 - User should not be able to login with invalid credentials', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2: Handle JavaScript alert
  page.once('dialog', async dialog => {
    console.log('Login error message:', dialog.message());
    await dialog.accept();
  });

  // Step 3: Enter invalid credentials and submit login
  await login(page, invalidUser.username, invalidUser.password);

  // Step 4: Verify user is not logged in
  await expect(page.locator('#nameofuser')).not.toBeVisible();

});

test('TC-005 - User should not be able to login with empty credentials', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2: Listen for JavaScript alert
  page.once('dialog', async dialog => {
    console.log('Validation message:', dialog.message());
    await dialog.accept();
  });

  // Step 3: Click Login without entering credentials
  await login(page, '', '');

  // Step 4: Verify user is not logged in
  await expect(page.locator('#nameofuser')).not.toBeVisible();

});

test('TC-006 - User should be able to logout', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2: Login with valid credentials
  await login(page, validUser.username, validUser.password);

  // Step 3: Verify successful login
  await expect(page.locator('#nameofuser')).toContainText(`Welcome ${validUser.username}`);

  // Step 4: Click Logout
  await page.getByRole('link', { name: 'Log out' }).click();

  // Step 5: Verify logout
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();

});

test('TC-007 - User should be able to view product details', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2: Click product link
  await page.getByRole('link', { name: product.name }).click();

  // Step 3: Verify product detail page
  await expect(page.locator('.name')).toHaveText(product.name);

  // Step 4: Verify product price is visible
  await expect(page.locator('.price-container')).toBeVisible();

});

test('TC-008 - User should be able to add product to cart', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2, 3, & 4: Select product, add to cart, and handle confirmation alert
  const { dialogMessage } = await addProductToCart(page, product.name);

  // Verify dialog confirmation message
  expect(dialogMessage).toBe('Product added');

});

test('TC-009 - User should be able to see added product in cart', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await openHomepage(page);

  // Step 2, 3, & 4: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 5: Open Cart page
  await openCart(page);

  // Step 6: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name,  { timeout: 10000 });

});

test('TC-010 - User should be able to remove product from cart', async ({ page }) => {

  // Step 1: Open homepage
  await openHomepage(page);

  // Step 2, 3, & 4: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 5: Open Cart page
  await openCart(page);

  // Step 6: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name);

  // Step 7: Click Delete
  await page.getByRole('link', { name: 'Delete' }).click();

  // Step 8: Verify product is removed
  await expect(page.locator('#tbodyid'))
    .not.toContainText(product.name);

});

test('TC-011 - User should be able to complete a purchase', async ({ page }) => {

  // Step 1: Open homepage
  await openHomepage(page);

  // Step 2 & 3: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 4: Open Cart page
  await openCart(page);

  // Step 5: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name);

  // Step 6: Click Place Order
  await page.getByRole('button', { name: 'Place Order' }).click();

  // Step 7: Fill customer information
  await page.locator('#name').fill(customerInfo.name);
  await page.locator('#country').fill(customerInfo.country);
  await page.locator('#city').fill(customerInfo.city);
  await page.locator('#card').fill(customerInfo.card);
  await page.locator('#month').fill(customerInfo.month);
  await page.locator('#year').fill(customerInfo.year);

  // Step 8: Click Purchase
  await page.getByRole('button', { name: 'Purchase' }).click();

  // Step 9: Verify purchase confirmation
  await expect(page.locator('.sweet-alert h2'))
    .toHaveText('Thank you for your purchase!');

});

test('TC-012 - User should be able to see the correct total price in cart', async ({ page }) => {

  // Step 1: Open homepage
  await openHomepage(page);

  // Step 2, 3, & 4: Select product and add to cart
  const { dialogMessage } = await addProductToCart(page, product.name);
  expect(dialogMessage).toBe('Product added');

  // Step 5: Open Cart page
  await openCart(page);

  // Step 6: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText(product.name);

  // Step 7: Verify total price
  await expect(page.locator('#totalp'))
    .toHaveText(product.price);

});
