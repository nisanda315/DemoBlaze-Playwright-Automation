const { test, expect } = require('@playwright/test');
const { openHomepage } = require('./helpers/test-helpers');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-041 - Open Contact Modal', async ({ page }) => {

  // Step 1: Click Contact navigation link
  await page.getByRole('link', { name: 'Contact' }).click();

  // Step 2: Verify Contact modal is visible
  await expect(page.locator('#exampleModal')).toBeVisible();

  // Step 3: Verify modal title
  await expect(page.locator('#exampleModalLabel')).toHaveText('New message');

});

test('TC-042 - Send Contact Message with Valid Data', async ({ page }) => {

  // Step 1: Open Contact modal
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page.locator('#exampleModal')).toBeVisible();

  // Step 2: Fill contact inputs
  await page.locator('#recipient-email').fill('test@example.com');
  await page.locator('#recipient-name').fill('Test User');
  await page.locator('#message-text').fill('Hello DemoBlaze team!');

  // Step 3: Register dialog listener before clicking Send message
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 4: Click Send message button
  await page.locator('#exampleModal button').filter({ hasText: 'Send message' }).click();
  const dialogMessage = await dialogPromise;

  // Step 5: Verify confirmation alert message and modal closure
  expect(dialogMessage).toBe('Thanks for the message!!');
  await expect(page.locator('#exampleModal')).not.toBeVisible();

});

test('TC-043 - Submit Contact Form with Empty Fields', async ({ page }) => {

  // Step 1: Open Contact modal
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page.locator('#exampleModal')).toBeVisible();

  // Step 2: Register dialog listener before clicking Send message
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 3: Click Send message button without filling inputs
  await page.locator('#exampleModal button').filter({ hasText: 'Send message' }).click();
  const dialogMessage = await dialogPromise;

  // Step 4: Observe application behavior (displays confirmation alert despite empty inputs)
  expect(dialogMessage).toBe('Thanks for the message!!');
  await expect(page.locator('#exampleModal')).not.toBeVisible();

});

test('TC-044 - Submit Contact Form with Invalid Email', async ({ page }) => {

  // Step 1: Open Contact modal
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page.locator('#exampleModal')).toBeVisible();

  // Step 2: Fill invalid email format and valid name/message
  await page.locator('#recipient-email').fill('invalidemail');
  await page.locator('#recipient-name').fill('Test User');
  await page.locator('#message-text').fill('Testing email format validation');

  // Step 3: Register dialog listener before clicking Send message
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  // Step 4: Click Send message button
  await page.locator('#exampleModal button').filter({ hasText: 'Send message' }).click();
  const dialogMessage = await dialogPromise;

  // Step 5: Observe application behavior (displays confirmation alert despite invalid email)
  expect(dialogMessage).toBe('Thanks for the message!!');
  await expect(page.locator('#exampleModal')).not.toBeVisible();

});

test('TC-045 - Close Contact Modal', async ({ page }) => {

  // Step 1: Open Contact modal
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page.locator('#exampleModal')).toBeVisible();

  // Step 2: Click Close button
  await page.locator('#exampleModal button').filter({ hasText: 'Close' }).click();

  // Step 3: Verify modal is hidden
  await expect(page.locator('#exampleModal')).not.toBeVisible();

});
