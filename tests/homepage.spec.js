
const { test, expect } = require('@playwright/test');
const { openHomepage } = require('./helpers/test-helpers');

test.beforeEach(async ({ page }) => {
  await openHomepage(page);
});

test('TC-001 - User should be able to open Demoblaze homepage', async ({ page }) => {

  // Step 1: Verify page title
  await expect(page).toHaveTitle(/STORE/);

  // Step 2: Verify product catalog is visible
  await expect(page.locator('#tbodyid')).toBeVisible();

  // Step 3: Verify at least one product is displayed
  await expect(page.locator('#tbodyid .card').first()).toBeVisible();

});

test('TC-013 - Verify all main navigation links are visible', async ({ page }) => {

  await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'About us' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart', exact: true })).toBeVisible();
  await expect(page.locator('#login2')).toBeVisible();
  await expect(page.locator('#signin2')).toBeVisible();

});

test('TC-014 - Verify Phones category filtering', async ({ page }) => {

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/bycat') && response.request().method() === 'POST'
  );

  await page.getByRole('link', { name: 'Phones' }).click();
  const response = await responsePromise;
  expect(response.ok()).toBeTruthy();

  const expectedPhones = [
    'Samsung galaxy s6',
    'Nokia lumia 1520',
    'Nexus 6',
    'Samsung galaxy s7',
    'Iphone 6 32gb',
    'Sony xperia z5',
    'HTC One M9',
  ];

  await expect.poll(async () => {
    const titles = await page.locator('#tbodyid .card-title').allInnerTexts();
    return titles.map(t => t.trim()).sort();
  }).toEqual([...expectedPhones].sort());

});

test('TC-015 - Verify Laptops category filtering', async ({ page }) => {

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/bycat') && response.request().method() === 'POST'
  );

  await page.getByRole('link', { name: 'Laptops' }).click();
  const response = await responsePromise;
  expect(response.ok()).toBeTruthy();

  const expectedLaptops = [
    'Sony vaio i5',
    'Sony vaio i7',
    'MacBook air',
    'Dell i7 8gb',
    '2017 Dell 15.6 inch',
    'MacBook Pro',
  ];

  await expect.poll(async () => {
    const titles = await page.locator('#tbodyid .card-title').allInnerTexts();
    return titles.map(t => t.trim().toLowerCase()).sort();
  }).toEqual(
  expectedLaptops.map(t => t.trim().toLowerCase()).sort()
);

});

test('TC-016 - Verify Monitors category filtering', async ({ page }) => {

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/bycat') && response.request().method() === 'POST'
  );

  await page.getByRole('link', { name: 'Monitors' }).click();
  const response = await responsePromise;
  expect(response.ok()).toBeTruthy();

  const expectedMonitors = [
    'Apple monitor 24',
    'Asus Full HD',
  ];

  await expect.poll(async () => {
    const titles = await page.locator('#tbodyid .card-title').allInnerTexts();
    return titles.map(t => t.trim().toLowerCase()).sort();
  }).toEqual(
  expectedMonitors.map(t => t.trim().toLowerCase()).sort()
);

});

test('TC-017 - Verify Next pagination changes the displayed product set', async ({ page }) => {

  const page1Titles = (await page.locator('#tbodyid .card-title').allInnerTexts()).map(t => t.trim()).sort();

  const responsePromise = page.waitForResponse(
    response => response.url().includes('/pagination') && response.request().method() === 'POST'
  );

  await page.locator('#next2').click();
  const response = await responsePromise;
  expect(response.ok()).toBeTruthy();

  await expect.poll(async () => {
    const titles = await page.locator('#tbodyid .card-title').allInnerTexts();
    return titles.map(t => t.trim()).sort();
  }).not.toEqual(page1Titles);

});

test('TC-018 - Navigate Next then Previous and compare returned product set', async ({ page }) => {

  const getTitles = async () => {
    const titles = await page.locator('#tbodyid .card-title').allInnerTexts();
    return titles.map(t => t.trim()).sort();
  };

  const initialTitles = await getTitles();
  console.log('INITIAL:', initialTitles);

  const nextResponsePromise = page.waitForResponse(
    response => response.url().includes('/pagination') &&
      response.request().method() === 'POST'
  );

  await page.locator('#next2').click();

  const nextResponse = await nextResponsePromise;
  console.log('NEXT STATUS:', nextResponse.status());
  console.log('NEXT RESPONSE:', await nextResponse.text());

  await expect.poll(getTitles).not.toEqual(initialTitles);

  const page2Titles = await getTitles();
  console.log('PAGE 2:', page2Titles);

  const prevResponsePromise = page.waitForResponse(
    response => response.url().includes('/pagination') &&
      response.request().method() === 'POST'
  );

  await page.locator('#prev2').click();

  const prevResponse = await prevResponsePromise;
  console.log('PREVIOUS STATUS:', prevResponse.status());
  console.log('PREVIOUS RESPONSE:', await prevResponse.text());

  await expect.poll(getTitles).not.toEqual(page2Titles);

  const returnedTitles = await getTitles();
  console.log('RETURNED:', returnedTitles);

  expect(returnedTitles).toEqual(initialTitles);

});

test('TC-019 - Verify the active carousel image changes after clicking Next', async ({ page }) => {

  await page.setViewportSize({ width: 1280, height: 720 });
  await expect(page.locator('#carouselExampleIndicators')).toBeVisible();

  const activeImg = page.locator('#carouselExampleIndicators .carousel-item.active img');
  await expect(activeImg).toBeVisible();

  const initialSrc = await activeImg.getAttribute('src');
  expect(initialSrc).toBeTruthy();

  await page.locator('#carouselExampleIndicators .carousel-control-next').click();

  await expect(page.locator('#carouselExampleIndicators .carousel-item.active img')).not.toHaveAttribute('src', initialSrc);

});

test('TC-020 - Verify the active carousel image changes after clicking Previous', async ({ page }) => {

  await page.setViewportSize({ width: 1280, height: 720 });
  await expect(page.locator('#carouselExampleIndicators')).toBeVisible();

  const activeImg = page.locator('#carouselExampleIndicators .carousel-item.active img');
  await expect(activeImg).toBeVisible();

  const initialSrc = await activeImg.getAttribute('src');
  expect(initialSrc).toBeTruthy();

  await page.locator('#carouselExampleIndicators .carousel-control-prev').click();

  await expect(page.locator('#carouselExampleIndicators .carousel-item.active img')).not.toHaveAttribute('src', initialSrc);

});
