const { expect } = require('@playwright/test');

/**
 * Test Helper Functions for DemoBlaze Playwright Automation (CommonJS)
 */

/**
 * Opens the DemoBlaze homepage and waits for the product catalog container to be visible.
 * @param {import('@playwright/test').Page} page
 */
async function openHomepage(page) {
  await page.goto('/');
  await expect(page.locator('#tbodyid')).toBeVisible();
}

/**
 * Logs in to DemoBlaze with the provided credentials.
 * Synchronizes modal visibility, input entry, form submission, and optional POST /login API response.
 * Does not assert successful login outcome so it can be used for both valid and invalid credential tests.
 * For invalid or empty credentials, callers should register a page dialog handler before calling login().
 * @param {import('@playwright/test').Page} page
 * @param {string} username
 * @param {string} password
 * @returns {Promise<import('@playwright/test').Response|null>} The login HTTP Response if a request was dispatched, or null if client-side validation prevented it.
 */
async function login(page, username, password) {
  await page.getByRole('link', { name: 'Log in' }).click();
  await expect(page.locator('#logInModal')).toBeVisible();

  await page.locator('#loginusername').fill(username || '');
  await page.locator('#loginpassword').fill(password || '');

  // DemoBlaze dispatches POST /login only when credentials are provided.
  // If credentials are empty, client-side JS triggers an alert without sending an API request.
  const sendsApiRequest = Boolean(username || password);
  const responsePromise = sendsApiRequest
    ? page.waitForResponse(
        response => response.url().includes('/login') && response.request().method() === 'POST'
      )
    : null;

  await page.locator('#logInModal button').filter({ hasText: 'Log in' }).click();

  let response = null;
  if (responsePromise) {
    response = await responsePromise;
  }

  return response;
}

/**
 * Adds a product to the cart.
 * If a productName is provided, navigates from catalog to product detail page first and verifies landing.
 * If productName is omitted, assumes page is already on a product detail page.
 * Registers dialog and POST /addtocart listeners before clicking "Add to cart".
 * Accepts the dialog promptly when it appears.
 * @param {import('@playwright/test').Page} page
 * @param {string} [productName] - Optional product name to select from the catalog.
 * @returns {Promise<{ dialogMessage: string, response: import('@playwright/test').Response }>} The dialog message and raw HTTP Response object.
 */
async function addProductToCart(page, productName) {
  if (productName) {
    await page.getByRole('link', { name: productName }).click();
    await expect(page.getByRole('link', { name: 'Add to cart' })).toBeVisible();
  }

  // Register listeners prior to click to prevent race conditions.
  // The dialog handler immediately accepts the alert upon arrival.
  const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
    const message = dialog.message();
    await dialog.accept();
    return message;
  });

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/addtocart') && response.request().method() === 'POST'
  );

  await page.getByRole('link', { name: 'Add to cart' }).click();

  const [dialogMessage, response] = await Promise.all([dialogPromise, responsePromise]);

  return { dialogMessage, response };
}

/**
 * Opens the shopping cart page and waits for URL and table element to be ready.
 * @param {import('@playwright/test').Page} page
 */
async function openCart(page) {
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await page.waitForURL('**/cart.html');
  await expect(page.locator('#tbodyid')).toBeVisible();
}

module.exports = {
  openHomepage,
  login,
  addProductToCart,
  openCart,
};


