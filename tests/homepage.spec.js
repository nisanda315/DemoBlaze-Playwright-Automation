
import { test, expect } from '@playwright/test';

test('TC-001 - User should be able to open Demoblaze homepage', async ({ page }) => {

  // Step 1: Navigate to homepage
await page.goto('/');

  // Step 2: Verify page title
  await expect(page).toHaveTitle(/STORE/);

  // Step 3: Verify product catalog is visible
  await expect(page.locator('#tbodyid')).toBeVisible();

  // Step 4: Verify at least one product is displayed
  await expect(page.locator('#tbodyid .card').first()).toBeVisible();

});

test('TC-002 - User should be able to open Login modal', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Click Login button
  await page.getByRole('link', { name: 'Log in' }).click();

  // Step 3: Verify Login modal is visible
  await expect(page.locator('#logInModal')).toBeVisible();

});

test('TC-003 - User should be able to login with valid credentials', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Open Login modal
  await page.getByRole('link', { name: 'Log in' }).click();

  // Step 3: Enter valid username and password
  await page.locator('#loginusername').fill('noytest');
  await page.locator('#loginpassword').fill('noytest123');

  // Step 4: Click Login
  await page.locator('#logInModal button').filter({ hasText: 'Log in' }).click();

  // Step 5: Verify successful login
  await expect(page.locator('#nameofuser')).toContainText('Welcome noytest');

});

test('TC-004 - User should not be able to login with invalid credentials', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Open Login modal
  await page.getByRole('link', { name: 'Log in' }).click();

  // Step 3: Enter invalid credentials
  await page.locator('#loginusername').fill('noytest');
  await page.locator('#loginpassword').fill('wrongpassword123');

  // Step 4: Handle JavaScript alert
  page.once('dialog', async dialog => {
    console.log('Login error message:', dialog.message());
    await dialog.accept();
  });

  // Step 5: Click Login
  await page.locator('#logInModal button').filter({ hasText: 'Log in' }).click();

  // Step 6: Verify user is not logged in
  await expect(page.locator('#nameofuser')).not.toBeVisible();

});

test('TC-005 - User should not be able to login with empty credentials', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Open Login modal
  await page.getByRole('link', { name: 'Log in' }).click();

  // Step 3: Listen for JavaScript alert
  page.once('dialog', async dialog => {
    console.log('Validation message:', dialog.message());
    await dialog.accept();
  });

  // Step 4: Click Login without entering credentials
  await page.locator('#logInModal button').filter({ hasText: 'Log in' }).click();

  // Step 5: Verify user is not logged in
  await expect(page.locator('#nameofuser')).not.toBeVisible();

});

test('TC-006 - User should be able to logout', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Login with valid credentials
  await page.getByRole('link', { name: 'Log in' }).click();

  await page.locator('#loginusername').fill('noytest');
  await page.locator('#loginpassword').fill('noytest123');

  await page.locator('#logInModal button').filter({ hasText: 'Log in' }).click();

  // Step 3: Verify successful login
  await expect(page.locator('#nameofuser')).toContainText('Welcome noytest');

  // Step 4: Click Logout
  await page.getByRole('link', { name: 'Log out' }).click();

  // Step 5: Verify logout
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();

});

test('TC-007 - User should be able to view product details', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Click Samsung galaxy s6 product
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

  // Step 3: Verify product detail page
  await expect(page.locator('.name')).toHaveText('Samsung galaxy s6');

  // Step 4: Verify product price is visible
  await expect(page.locator('.price-container')).toBeVisible();

});

test('TC-008 - User should be able to add product to cart', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Select Samsung galaxy s6
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

  // Step 3: Wait for the confirmation alert
  page.once('dialog', async dialog => {
    console.log('Add to cart message:', dialog.message());

    expect(dialog.message()).toBe('Product added');

    await dialog.accept();
  });

  // Step 4: Click Add to cart
  await page.getByRole('link', { name: 'Add to cart' }).click();

});

test('TC-009 - User should be able to see added product in cart', async ({ page }) => {

  // Step 1: Open Demoblaze homepage
  await page.goto('/');

  // Step 2: Select Samsung galaxy s6
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

  // Step 3: Handle confirmation alert
  page.once('dialog', async dialog => {
    console.log('Add to cart message:', dialog.message());
    await dialog.accept();
  });

  // Step 4: Add product to cart
  await page.getByRole('link', { name: 'Add to cart' }).click();

  // Step 5: Open Cart page
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  // Step 6: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText('Samsung galaxy s6',  { timeout: 10000 });

});

test('TC-010 - User should be able to remove product from cart', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select Samsung galaxy s6
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

  // Step 3: Wait for add to cart dialog
 const dialogPromise = page.waitForEvent('dialog');

 // Step 4: Add product to cart
 await page.getByRole('link', { name: 'Add to cart' }).click();

 const dialog = await dialogPromise;

 console.log('Add to cart message:', dialog.message());

 expect(dialog.message()).toBe('Product added');

 await dialog.accept();

  // Step 5: Open Cart page
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  // Step 6: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText('Samsung galaxy s6');

  // Step 7: Click Delete
  await page.getByRole('link', { name: 'Delete' }).click();

  // Step 8: Verify product is removed
  await expect(page.locator('#tbodyid'))
    .not.toContainText('Samsung galaxy s6');

});

test('TC-011 - User should be able to complete a purchase', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select Samsung galaxy s6
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

  // Step 3: Add product to cart and verify alert
const dialogPromise = page.waitForEvent('dialog');

await page.getByRole('link', { name: 'Add to cart' }).click();

const dialog = await dialogPromise;

console.log('Add to cart message:', dialog.message());

expect(dialog.message()).toBe('Product added');

await dialog.accept();

  // Step 4: Open Cart page
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  // Step 5: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText('Samsung galaxy s6');

  // Step 6: Click Place Order
  await page.getByRole('button', { name: 'Place Order' }).click();

  // Step 7: Fill customer information
  await page.locator('#name').fill('Nay Test');
  await page.locator('#country').fill('Indonesia');
  await page.locator('#city').fill('Jakarta');
  await page.locator('#card').fill('1234567890123456');
  await page.locator('#month').fill('December');
  await page.locator('#year').fill('2026');

  // Step 8: Click Purchase
  await page.getByRole('button', { name: 'Purchase' }).click();

  // Step 9: Verify purchase confirmation
  await expect(page.locator('.sweet-alert h2'))
    .toHaveText('Thank you for your purchase!');

});

test('TC-012 - User should be able to see the correct total price in cart', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select Samsung galaxy s6
  await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

  // Step 3: Wait for add to cart dialog
  const dialogPromise = page.waitForEvent('dialog');

  // Step 4: Add product to cart
  await page.getByRole('link', { name: 'Add to cart' }).click();

  const dialog = await dialogPromise;
  expect(dialog.message()).toBe('Product added');
  await dialog.accept();

  // Step 5: Open Cart page
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  // Step 6: Verify product exists in cart
  await expect(page.locator('#tbodyid'))
    .toContainText('Samsung galaxy s6');

  // Step 7: Verify total price
  await expect(page.locator('#totalp'))
    .toHaveText('360');

});
