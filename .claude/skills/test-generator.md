---
name: test-generator
description: Generates high-quality tests from code, specs, or requirements
trigger:
  - "generate test"
  - "create test"
  - "write test for"
  - "test this"
model: codex
priority: high
examples: ../rag/knowledge-base/test-patterns
---

# Test Generator Skill

## Purpose
Automatically generates comprehensive tests based on code analysis, specifications, and RAG-retrieved patterns.

## Capabilities

### 1. Unit Test Generation
- Pure functions and utilities
- Business logic validation
- Edge cases and boundary values
- Error handling scenarios

### 2. Integration Test Generation
- API endpoint testing
- Database operations
- Service layer interactions
- Third-party integrations

### 3. E2E Test Generation
- User flow scenarios
- Playwright automation scripts
- Visual regression tests
- Accessibility checks

### 4. Test Data Generation
- Mock data factories
- Fixtures and seeds
- Edge case data sets

## Input Analysis

The skill analyzes:
- Function signatures and types
- Business logic complexity
- Dependencies and side effects
- Error handling patterns
- Existing test patterns (via RAG)

## Output Format

### Unit Test Example
```typescript
import { describe, it, expect } from 'vitest';
import { calculateDiscount } from './pricing';

describe('calculateDiscount', () => {
  it('should apply 10% discount for orders over $100', () => {
    const result = calculateDiscount(150);
    expect(result).toBe(135);
  });

  it('should return original price when under threshold', () => {
    const result = calculateDiscount(50);
    expect(result).toBe(50);
  });

  it('should handle zero and negative values', () => {
    expect(calculateDiscount(0)).toBe(0);
    expect(calculateDiscount(-10)).toBe(-10);
  });

  it('should handle edge case at exact threshold', () => {
    const result = calculateDiscount(100);
    expect(result).toBe(100);
  });
});
```

### Integration Test Example
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { setupTestDB, teardownTestDB } from '../test-utils';
import { createUser, getUserById } from './userService';

describe('User Service Integration', () => {
  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  it('should create and retrieve user', async () => {
    const userData = { email: 'test@example.com', name: 'Test User' };
    const user = await createUser(userData);

    const retrieved = await getUserById(user.id);
    expect(retrieved).toMatchObject(userData);
  });

  it('should handle duplicate email error', async () => {
    await createUser({ email: 'duplicate@example.com', name: 'User 1' });

    await expect(
      createUser({ email: 'duplicate@example.com', name: 'User 2' })
    ).rejects.toThrow('Email already exists');
  });
});
```

### E2E Test Example (Playwright)
```typescript
import { test, expect } from '@playwright/test';

test.describe('User Login Flow', () => {
  test('should successfully login with valid credentials', async ({ page }) => {
    await page.goto('/login');

    await page.fill('[data-testid="email-input"]', 'user@example.com');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.click('[data-testid="login-button"]');

    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid="user-name"]')).toContainText('User');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/login');

    await page.fill('[data-testid="email-input"]', 'wrong@example.com');
    await page.fill('[data-testid="password-input"]', 'wrongpass');
    await page.click('[data-testid="login-button"]');

    await expect(page.locator('[role="alert"]')).toContainText('Invalid credentials');
  });
});
```

## Test Quality Standards

### ✅ Good Tests
- Clear, descriptive test names
- Arrange-Act-Assert pattern
- One assertion per test (when possible)
- No hardcoded magic values
- Proper setup and teardown
- Independent and isolated

### ❌ Avoid
- Testing implementation details
- Overly complex test logic
- Brittle selectors (prefer data-testid)
- Shared mutable state between tests
- Testing third-party libraries

## RAG Integration

Before generating tests, retrieves:
- Similar test patterns from knowledge base
- Project-specific conventions
- Common edge cases for the function type
- Error handling patterns

## Workflow

1. **Analyze Code**: Parse function, dependencies, types
2. **RAG Retrieval**: Find similar test patterns
3. **Generate Tests**: Create comprehensive test suite
4. **Validate**: Ensure syntax and patterns match project
5. **Execute**: Run tests to verify they work
6. **Report**: Coverage impact and results

## Configuration

```json
{
  "test-generator": {
    "framework": "vitest",
    "e2e-framework": "playwright",
    "coverage-target": 80,
    "generate-edge-cases": true,
    "include-performance-tests": false
  }
}
```

## Hooks Integration

- Triggers `after-test-generation` hook to run new tests
- Updates coverage metrics
- Can trigger notification hooks on completion
