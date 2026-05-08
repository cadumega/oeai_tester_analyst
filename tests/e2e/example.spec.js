const { test, expect } = require('@playwright/test');

test.describe('Example Domain', () => {
  test('loads the example page and captures a screenshot', async ({ page }, testInfo) => {
    await page.goto('https://example.com/');

    // Validate the browser title before storing the page screenshot artifact.
    await expect(page).toHaveTitle(/Example Domain/);

    await page.screenshot({
      path: testInfo.outputPath('example-domain.png'),
      fullPage: true,
    });
  });
});
