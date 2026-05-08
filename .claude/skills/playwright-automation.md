---
name: playwright-automation
description: End-to-end testing automation with Playwright
trigger:
  - "e2e test"
  - "playwright test"
  - "automate this flow"
  - "test user journey"
  - "visual test"
model: sonnet
mcp: playwright
priority: high
---

# Playwright Automation Skill

## Purpose
Automates end-to-end testing, visual regression, and accessibility testing using Playwright MCP integration.

## Capabilities

### 1. User Flow Automation
- Multi-step user journeys
- Form interactions
- Navigation flows
- Authentication scenarios

### 2. Visual Regression Testing
- Screenshot comparisons
- Layout validation
- Responsive design checks
- Cross-browser testing

### 3. Accessibility Testing
- ARIA compliance
- Keyboard navigation
- Screen reader compatibility
- WCAG 2.1 validation

### 4. API Testing Integration
- Network request interception
- Response validation
- Performance monitoring
- Error handling

## Test Patterns

### Authentication Flow
```typescript
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('complete login flow', async ({ page }) => {
    // Navigate
    await page.goto('/login');

    // Interact
    await page.fill('[data-testid="email"]', 'user@example.com');
    await page.fill('[data-testid="password"]', 'SecurePass123!');
    await page.click('[data-testid="login-btn"]');

    // Assert
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid="welcome"]'))
      .toContainText('Welcome back');

    // Verify persistence
    await page.reload();
    await expect(page).toHaveURL('/dashboard');
  });

  test('handle invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[data-testid="email"]', 'wrong@example.com');
    await page.fill('[data-testid="password"]', 'wrong');
    await page.click('[data-testid="login-btn"]');

    await expect(page.locator('[role="alert"]'))
      .toContainText('Invalid credentials');
    await expect(page).toHaveURL('/login');
  });
});
```

### E-commerce Checkout Flow
```typescript
test.describe('Checkout Process', () => {
  test.beforeEach(async ({ page }) => {
    // Setup: Login and add items to cart
    await page.goto('/');
    await loginUser(page, 'test@example.com', 'password');
    await addItemToCart(page, 'product-123');
  });

  test('complete purchase successfully', async ({ page }) => {
    // Go to cart
    await page.click('[data-testid="cart-icon"]');
    await expect(page.locator('[data-testid="cart-item"]')).toBeVisible();

    // Proceed to checkout
    await page.click('[data-testid="checkout-btn"]');

    // Fill shipping info
    await page.fill('[name="address"]', '123 Test St');
    await page.fill('[name="city"]', 'Test City');
    await page.fill('[name="zipcode"]', '12345');

    // Fill payment info (test mode)
    await page.fill('[name="cardNumber"]', '4242424242424242');
    await page.fill('[name="expiry"]', '12/25');
    await page.fill('[name="cvc"]', '123');

    // Submit order
    await page.click('[data-testid="place-order-btn"]');

    // Verify success
    await expect(page.locator('[data-testid="order-confirmation"]'))
      .toBeVisible();
    await expect(page.locator('[data-testid="order-number"]'))
      .toContainText(/ORD-\d+/);
  });

  test('validate form errors', async ({ page }) => {
    await page.click('[data-testid="cart-icon"]');
    await page.click('[data-testid="checkout-btn"]');

    // Try to submit without filling form
    await page.click('[data-testid="place-order-btn"]');

    // Should show validation errors
    await expect(page.locator('[data-testid="error-address"]'))
      .toBeVisible();
    await expect(page.locator('[data-testid="error-payment"]'))
      .toBeVisible();
  });
});
```

### Visual Regression Testing
```typescript
test.describe('Visual Regression', () => {
  test('homepage layout', async ({ page }) => {
    await page.goto('/');

    // Full page screenshot
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      maxDiffPixels: 100
    });
  });

  test('responsive design - mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    await expect(page).toHaveScreenshot('homepage-mobile.png');
  });

  test('dark mode', async ({ page }) => {
    await page.goto('/');
    await page.click('[data-testid="theme-toggle"]');

    await expect(page).toHaveScreenshot('homepage-dark.png');
  });
});
```

### Accessibility Testing
```typescript
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Accessibility', () => {
  test('homepage should be accessible', async ({ page }) => {
    await page.goto('/');
    await injectAxe(page);

    // Run accessibility checks
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true }
    });
  });

  test('keyboard navigation', async ({ page }) => {
    await page.goto('/');

    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="nav-link-1"]'))
      .toBeFocused();

    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="nav-link-2"]'))
      .toBeFocused();

    // Test Enter key activation
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/about/);
  });
});
```

### API Testing with Network Interception
```typescript
test.describe('API Integration', () => {
  test('should load user data', async ({ page }) => {
    // Setup network interception
    await page.route('**/api/user', route => {
      route.fulfill({
        status: 200,
        body: JSON.stringify({
          id: 1,
          name: 'Test User',
          email: 'test@example.com'
        })
      });
    });

    await page.goto('/profile');

    await expect(page.locator('[data-testid="user-name"]'))
      .toContainText('Test User');
  });

  test('should handle API errors gracefully', async ({ page }) => {
    // Simulate API error
    await page.route('**/api/user', route => {
      route.fulfill({ status: 500 });
    });

    await page.goto('/profile');

    await expect(page.locator('[data-testid="error-message"]'))
      .toContainText('Failed to load user data');
  });

  test('should show loading state', async ({ page }) => {
    // Delay API response
    await page.route('**/api/user', async route => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      route.continue();
    });

    await page.goto('/profile');

    // Should show loader
    await expect(page.locator('[data-testid="loader"]')).toBeVisible();

    // Should hide loader after data loads
    await expect(page.locator('[data-testid="loader"]'))
      .not.toBeVisible({ timeout: 5000 });
  });
});
```

## MCP Integration

This skill uses Playwright MCP for:
- Browser automation via `browser_navigate`, `browser_click`, etc.
- Visual snapshots with `browser_snapshot`
- Screenshots with `browser_take_screenshot`
- Network monitoring with `browser_network_requests`

MCP tools are loaded on-demand when this skill is triggered.

## Best Practices

### ✅ Do
- Use `data-testid` attributes for reliable selectors
- Wait for elements with `expect().toBeVisible()`
- Test both happy and error paths
- Use page object models for complex flows
- Run visual tests in consistent environment
- Test accessibility as part of e2e suite

### ❌ Avoid
- CSS selectors that break easily
- Hard-coded waits (`page.waitForTimeout()`)
- Testing implementation details
- Overly long test scenarios
- Sharing state between tests
- Skipping visual regression diffs

## Configuration

```typescript
// playwright.config.ts
export default {
  testDir: './tests/e2e',
  timeout: 30000,
  retries: 2,
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['iPhone 12'] } },
  ],
};
```

## Workflow

1. **Define User Journey**: Identify critical flows to test
2. **Write Test Scenarios**: Create Playwright tests with assertions
3. **Run Tests**: Execute across browsers and devices
4. **Capture Artifacts**: Screenshots, videos, traces on failure
5. **Visual Regression**: Compare screenshots with baseline
6. **Report Results**: Generate HTML report and notify team

## CI/CD Integration

Runs automatically on:
- Pull requests (smoke tests)
- Pre-deployment (full suite)
- Scheduled runs (nightly)
- Manual triggers

## Reporting

Generates:
- HTML report with screenshots and videos
- JUnit XML for CI integration
- Visual diff reports
- Accessibility audit reports
- Performance metrics

## Troubleshooting

### Flaky Tests
- Add explicit waits with `expect().toBeVisible()`
- Use `page.waitForLoadState('networkidle')`
- Increase timeout for slow operations
- Mock flaky third-party APIs

### Selector Issues
- Prefer `data-testid` over CSS classes
- Use role-based selectors for accessibility
- Avoid XPath selectors
- Use Playwright Inspector to debug

### Performance
- Run tests in parallel (`workers: 4`)
- Use `test.describe.parallel()` for independent tests
- Skip unnecessary navigation
- Reuse authentication state
