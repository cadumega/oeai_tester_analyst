const { test, expect } = require('@playwright/test');

const HOME_URL = 'https://www.objectedge.com/';

async function gotoHomepage(page) {
  const response = await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });

  expect(response, 'Homepage should return a navigation response').not.toBeNull();
  expect(response.status(), 'Homepage should return a successful HTTP status').toBeLessThan(400);

  return response;
}

test.describe('Object Edge homepage', () => {
  test.beforeEach(async ({ page }) => {
    await gotoHomepage(page);
  });

  test('returns a successful response and renders the expected page title', async ({ page }) => {
    await expect(page).toHaveURL(/objectedge\.com\/?$/);
    await expect(page).toHaveTitle(/Object Edge/i);
  });

  test('displays primary navigation elements', async ({ page }) => {
    const navigationLinks = [
      /about/i,
      /services/i,
      /partners/i,
      /resources/i,
      /case studies/i,
      /contact us/i,
    ];

    for (const linkName of navigationLinks) {
      await expect(page.getByRole('link', { name: linkName }).first()).toBeVisible();
    }
  });

  test('displays key calls to action', async ({ page }) => {
    await expect(page.getByRole('link', { name: /schedule free consultation/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /explore salesforce solutions/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /explore ai solutions/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /explore our case studies/i })).toBeVisible();
  });

  test('includes accessible landmarks and visible headings', async ({ page }) => {
    await expect(page.locator('main, [role="main"]').first()).toBeVisible();
    await expect(page.locator('nav, [role="navigation"]').first()).toBeVisible();
    await expect(page.locator('footer, [role="contentinfo"]').first()).toBeVisible();

    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /foundational engineering/i })).toBeVisible();
  });

  test('matches the approved homepage visual snapshot', async ({ page }) => {
    await expect(page).toHaveScreenshot('objectedge-homepage.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
    });
  });
});
