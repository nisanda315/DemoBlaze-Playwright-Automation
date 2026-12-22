const { test, expect } = require('@playwright/test');
const { openHomepage } = require('./helpers/test-helpers');
const { product } = require('./fixtures/test-data');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-046 - Open About Us Modal', async ({ page }) => {

  // Step 1: Click About us navigation link
  await page.getByRole('link', { name: 'About us' }).click();

  // Step 2: Verify About Us modal is visible
  await expect(page.locator('#videoModal')).toBeVisible();

  // Step 3: Verify modal header title
  await expect(page.locator('#videoModalLabel')).toHaveText('About us');

});

test('TC-047 - Verify About Us Information and Video Availability', async ({ page }) => {

  // Step 1: Open About Us modal
  await page.getByRole('link', { name: 'About us' }).click();
  await expect(page.locator('#videoModal')).toBeVisible();

  // Step 2: Verify modal title
  await expect(page.locator('#videoModalLabel')).toHaveText('About us');

  // Step 3: Verify video player container is visible
  const videoContainer = page.locator('#example-video');
  await expect(videoContainer).toBeVisible();

  // Step 4: Verify video poster attribute
  await expect(videoContainer).toHaveAttribute('poster', 'imgs/front.jpg');

});

test('TC-048 - Close About Us Modal', async ({ page }) => {

  // Step 1: Open About Us modal
  await page.getByRole('link', { name: 'About us' }).click();
  await expect(page.locator('#videoModal')).toBeVisible();

  // Step 2: Click Close button in modal footer
  await page.locator('#videoModal .modal-footer button').filter({ hasText: 'Close' }).click();

  // Step 3: Verify modal is hidden
  await expect(page.locator('#videoModal')).not.toBeVisible();

});

test('TC-049 - Return to Homepage from Product Detail Using Home Navigation', async ({ page }) => {

  // Step 1: Navigate to product detail page
  await page.getByRole('link', { name: product.name }).click();
  await expect(page.locator('.name')).toHaveText(product.name);

  // Step 2: Click Home link in top navigation header
  await page.getByRole('link', { name: 'Home' }).click();

  // Step 3: Verify returned to homepage and catalog is visible
  await expect(page.locator('#tbodyid')).toBeVisible();
  await expect(page.locator('#tbodyid .card').first()).toBeVisible();

});
