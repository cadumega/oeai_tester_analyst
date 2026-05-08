const { test, expect } = require('@playwright/test');

test.describe('Object Edge Homepage', () => {
  test('loads the homepage and captures visual evidence', async ({ page }, testInfo) => {
    // Access the Object Edge public homepage.
    await page.goto('https://objectedge.com/');

    // Verify that the page has a title defined in the browser.
    await expect(page).toHaveTitle(/.+/);

    // Confirm that there is at least one visible primary or secondary heading.
    await expect(page.locator('h1, h2').first()).toBeVisible();

    // Save a full screenshot as a test artifact.
    await page.screenshot({
      path: testInfo.outputPath('objectedge-homepage.png'),
      fullPage: true,
    });
  });
});
