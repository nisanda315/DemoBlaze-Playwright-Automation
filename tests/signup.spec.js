const { test, expect } = require('@playwright/test');
const { openHomepage } = require('./helpers/test-helpers');
const { validUser } = require('./fixtures/test-data');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-021 - Open Sign Up Modal', async ({ page }) => {

  // Step 1: Click Sign up navigation link
  await page.locator('#signin2').click();

  // Step 2: Verify Sign Up modal is visible
  await expect(page.locator('#signInModal')).toBeVisible();

  // Step 3: Verify modal header title
  await expect(page.locator('#signInModalLabel')).toHaveText('Sign up');

});

test('TC-022 - Register with Valid Credentials', async ({ page }) => {

  const uniqueUsername = `testuser_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const password = 'pass12345';

  // Step 1: Open Sign Up modal
  await page.locator('#signin2').click();
  await expect(page.locator('#signInModal')).toBeVisible();

  // Step 2: Fill registration inputs
  await page.locator('#sign-username').fill(uniqueUsername);
  await page.locator('#sign-password').fill(password);

  // Step 3: Register dialog and API response listeners before clicking Sign up
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/signup') && response.request().method() === 'POST'
  );

  // Step 4: Click Sign up button
  await page.locator('#signInModal button').filter({ hasText: 'Sign up' }).click();

  const [dialogMessage, response] = await Promise.all([dialogPromise, responsePromise]);

  // Step 5: Verify response and alert details
  expect(response.status()).toBe(200);

  const responseText = await response.text();
  expect(responseText.trim()).toBe('""');

  expect(dialogMessage).toBe('Sign up successful.');

  // Step 6: Verify modal closes after successful registration
  await expect(page.locator('#signInModal')).not.toBeVisible();

});

test('TC-023 - Register with Duplicate Username', async ({ page }) => {

  // Step 1: Open Sign Up modal
  await page.locator('#signin2').click();
  await expect(page.locator('#signInModal')).toBeVisible();

  // Step 2: Fill inputs with existing username (noytest)
  await page.locator('#sign-username').fill(validUser.username);
  await page.locator('#sign-password').fill(validUser.password);

  // Step 3: Register listeners before clicking Sign up
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/signup') && response.request().method() === 'POST'
  );

  // Step 4: Click Sign up button
  await page.locator('#signInModal button').filter({ hasText: 'Sign up' }).click();

  const [dialogMessage, response] = await Promise.all([dialogPromise, responsePromise]);

  // Step 5: Verify response and alert details
  expect(response.status()).toBe(200);

  const responseBody = await response.text();
  expect(responseBody).toContain('This user already exist.');

  expect(dialogMessage).toBe('This user already exist.');

  // Step 6: Verify modal remains visible after duplicate username error
  await expect(page.locator('#signInModal')).toBeVisible();

});

test('TC-024 - Submit with Empty Username and Password', async ({ page }) => {

  // Step 1: Open Sign Up modal
  await page.locator('#signin2').click();
  await expect(page.locator('#signInModal')).toBeVisible();

  // Track if any POST /signup request is sent
  let signupRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/signup') && request.method() === 'POST') {
      signupRequestSent = true;
    }
  });

  // Step 2: Register dialog listener before clicking Sign up
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 3: Click Sign up button without filling inputs
  await page.locator('#signInModal button').filter({ hasText: 'Sign up' }).click();

  const dialogMessage = await dialogPromise;

  // Step 4: Verify client-side alert message
  expect(dialogMessage).toBe('Please fill out Username and Password.');

  // Step 5: Verify no network request was dispatched and modal remains open
  expect(signupRequestSent).toBe(false);
  await expect(page.locator('#signInModal')).toBeVisible();

});

test('TC-025 - Submit with Username Only', async ({ page }) => {

  // Step 1: Open Sign Up modal
  await page.locator('#signin2').click();
  await expect(page.locator('#signInModal')).toBeVisible();

  // Step 2: Fill username only and leave password empty
  await page.locator('#sign-username').fill('testuser_demo');

  let signupRequestSent = false;
  page.on('request', request => {
    if (request.url().includes('/signup') && request.method() === 'POST') {
      signupRequestSent = true;
    }
  });

  // Step 3: Register dialog listener before clicking Sign up
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 4: Click Sign up button
  await page.locator('#signInModal button').filter({ hasText: 'Sign up' }).click();

  const dialogMessage = await dialogPromise;

  // Step 5: Verify client-side alert message
  expect(dialogMessage).toBe('Please fill out Username and Password.');

  // Step 6: Verify no network request was dispatched and modal remains open
  expect(signupRequestSent).toBe(false);
  await expect(page.locator('#signInModal')).toBeVisible();

});

test('TC-026 - Close Sign Up Modal', async ({ page }) => {

  // Step 1: Open Sign Up modal
  await page.locator('#signin2').click();
  await expect(page.locator('#signInModal')).toBeVisible();

  // Step 2: Click Close button
  await page.locator('#signInModal button').filter({ hasText: 'Close' }).click();

  // Step 3: Verify modal is hidden
  await expect(page.locator('#signInModal')).not.toBeVisible();

});
