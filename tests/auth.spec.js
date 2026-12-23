const { test, expect } = require('@playwright/test');
const { openHomepage, login } = require('./helpers/test-helpers');
const { validUser, invalidUser } = require('./fixtures/test-data');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-002 - User should be able to open Login modal', async ({ page }) => {

  // Step 1: Click Login button
  await page.getByRole('link', { name: 'Log in' }).click();

  // Step 2: Verify Login modal is visible
  await expect(page.locator('#logInModal')).toBeVisible();

});

test('TC-003 - User should be able to login with valid credentials', async ({ page }) => {

  // Step 1: Login with valid credentials
  await login(page, validUser.username, validUser.password);

  // Step 2: Verify successful login
  await expect(page.locator('#nameofuser')).toContainText(`Welcome ${validUser.username}`);

});

test('TC-004 - User should not be able to login with invalid credentials', async ({ page }) => {

  // Step 1: Handle JavaScript alert
  page.once('dialog', async dialog => {
    console.log('Login error message:', dialog.message());
    await dialog.accept();
  });

  // Step 2: Enter invalid credentials and submit login
  await login(page, invalidUser.username, invalidUser.password);

  // Step 3: Verify user is not logged in
  await expect(page.locator('#nameofuser')).not.toBeVisible();

});

test('TC-005 - User should not be able to login with empty credentials', async ({ page }) => {

  // Step 1: Listen for JavaScript alert
  page.once('dialog', async dialog => {
    console.log('Validation message:', dialog.message());
    await dialog.accept();
  });

  // Step 2: Click Login without entering credentials
  await login(page, '', '');

  // Step 3: Verify user is not logged in
  await expect(page.locator('#nameofuser')).not.toBeVisible();

});

test('TC-006 - User should be able to logout', async ({ page }) => {

  // Step 1: Login with valid credentials
  await login(page, validUser.username, validUser.password);

  // Step 2: Verify successful login
  await expect(page.locator('#nameofuser')).toContainText(`Welcome ${validUser.username}`);

  // Step 3: Click Logout
  await page.getByRole('link', { name: 'Log out' }).click();

  // Step 4: Verify logout
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();

});

test('TC-050 - Verify Login Username and Password Fields Accept Various Characters', async ({ page }) => {

  // Step 1: Open Login modal
  await page.getByRole('link', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeVisible();

  const usernameInput = page.locator('#loginusername');
  const passwordInput = page.locator('#loginpassword');

  // Category 1: Alphabetic characters
  const alphaUser = 'AlphaTestUser';
  const alphaPass = 'AlphaTestPassword';
  await usernameInput.fill(alphaUser);
  await passwordInput.fill(alphaPass);
  await expect(usernameInput).toHaveValue(alphaUser);
  await expect(passwordInput).toHaveValue(alphaPass);

  // Category 2: Numeric characters
  const numericUser = '1234567890';
  const numericPass = '9876543210';
  await usernameInput.fill(numericUser);
  await passwordInput.fill(numericPass);
  await expect(usernameInput).toHaveValue(numericUser);
  await expect(passwordInput).toHaveValue(numericPass);

  // Category 3: Special characters
  const specialUser = '!@#$%^&*()_+-=[]{}|;:,.<>?/';
  const specialPass = '~`!@#$%^&*()_+-={}[]:";\'<>?,./';
  await usernameInput.fill(specialUser);
  await passwordInput.fill(specialPass);
  await expect(usernameInput).toHaveValue(specialUser);
  await expect(passwordInput).toHaveValue(specialPass);

  // Category 4: Emojis
  const emojiUser = '🚀🔥🎉✨';
  const emojiPass = '🔒🗝️🔑🤖';
  await usernameInput.fill(emojiUser);
  await passwordInput.fill(emojiPass);
  await expect(usernameInput).toHaveValue(emojiUser);
  await expect(passwordInput).toHaveValue(emojiPass);

});
