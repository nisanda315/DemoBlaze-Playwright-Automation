
const { test, expect } = require('@playwright/test');
const { openHomepage } = require('./helpers/test-helpers');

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
