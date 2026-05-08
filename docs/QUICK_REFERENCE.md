# Quick Reference Guide

Fast reference for common tasks and commands.

## Commands

### Testing
```bash
npm run test:unit              # Unit tests only
npm run test:integration       # Integration tests
npm run test:e2e               # E2E tests (Playwright)
npm run test:e2e:critical      # Critical E2E tests only
npm run test:visual            # Visual regression
npm run test:a11y              # Accessibility tests
npm run test:all               # All test suites
npm run test:watch             # Watch mode (auto-rerun)
npm run test:coverage          # With coverage report
npm run test:debug             # Debug mode
```

### Code Quality
```bash
npm run lint                   # Check code style
npm run lint:fix               # Auto-fix issues
npm run format                 # Format all files
npm run format:check           # Check formatting
```

### Coverage
```bash
npm run coverage:generate      # Generate coverage
npm run coverage:report        # HTML report
npm run coverage:diff          # Coverage difference
```

### Notifications
```bash
npm run notify:test-success    # Success notification
npm run notify:test-fail       # Failure notification
npm run notify:bug             # Bug alert
npm run notify:coverage-drop   # Coverage drop alert
npm run notify:deployment      # Deployment status
```

### RAG Knowledge Base
```bash
npm run rag:index              # Index knowledge base
npm run rag:search "query"     # Search patterns
npm run rag:add-pattern        # Add new pattern
```

## Claude Skills Triggers

### Test Strategy
- "define test strategy"
- "what should I test"
- "create test plan"
- "testing approach for [feature]"

### Test Generator
- "generate tests for [file/function]"
- "create test for [feature]"
- "write tests"
- "test this code"

### Bug Analyzer
- "analyze this bug"
- "why is [feature] failing"
- "investigate error"
- "root cause analysis"
- "debug this"

### Playwright Automation
- "e2e test for [flow]"
- "automate [user journey]"
- "test user flow"
- "visual test"
- "accessibility test"

## File Locations

### Configuration
- `.claude/skills/` - Testing skills
- `.claude/hooks/config.json` - Automation hooks
- `.claude/mcp.json` - MCP servers
- `.env` - Environment variables
- `package.json` - Scripts and dependencies

### Tests
- `tests/unit/` - Unit tests
- `tests/integration/` - Integration tests
- `tests/e2e/` - E2E tests
- `tests/visual/` - Visual regression

### Documentation
- `README.md` - Main documentation
- `CLAUDE.md` - Claude context
- `docs/GETTING_STARTED.md` - Setup guide
- `docs/google-chat-setup.md` - Webhook setup

### CI/CD
- `.github/workflows/ci.yml` - Main CI pipeline
- `.github/workflows/nightly-tests.yml` - Nightly tests

## Environment Variables

### Required
```bash
NODE_ENV=test
BASE_URL=http://localhost:3000
```

### Optional but Recommended
```bash
GOOGLE_CHAT_WEBHOOK_URL=...
GITHUB_TOKEN=...
DATABASE_URL=...
REDIS_URL=...
```

## Common Workflows

### Write New Feature Tests
1. Ask Claude: "define test strategy for [feature]"
2. Review strategy
3. Ask: "generate tests for [feature]"
4. Run: `npm run test:unit`
5. Check coverage: `npm run test:coverage`

### Debug Failing Test
1. Run: `npm run test:debug`
2. Or ask Claude: "analyze why [test] is failing"
3. Fix issue
4. Re-run: `npm run test:unit`

### Create E2E Test
1. Ask Claude: "create e2e test for [flow]"
2. Or generate: `npx playwright codegen http://localhost:3000`
3. Run: `npm run test:e2e`
4. Review artifacts in `playwright-report/`

### Add Test Pattern to RAG
1. Create: `rag/knowledge-base/test-patterns/my-pattern.md`
2. Write pattern with examples
3. Index: `npm run rag:index`
4. Query: `npm run rag:search "my pattern"`

### Deploy with Tests
1. Commit changes: `git commit -m "Add feature"`
2. Push: `git push`
3. CI runs automatically
4. Check Google Chat for results
5. If passed, deploy proceeds

## Hook Events

### Automatic Triggers
- `pre-commit` - Before each git commit
- `after-test-fail` - When tests fail
- `pre-deploy` - Before deployment
- `post-deploy` - After deployment
- `on-bug-detected` - Bug in monitoring
- `on-coverage-drop` - Coverage below threshold
- `nightly-test-run` - 2 AM daily

## Test Patterns

### Unit Test Template
```typescript
import { describe, it, expect } from 'vitest';

describe('MyFunction', () => {
  it('should handle normal case', () => {
    expect(myFunction(input)).toBe(expected);
  });

  it('should handle edge case', () => {
    expect(myFunction(edge)).toBe(edgeResult);
  });

  it('should throw on invalid input', () => {
    expect(() => myFunction(invalid)).toThrow();
  });
});
```

### Integration Test Template
```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';

describe('API Endpoint', () => {
  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await cleanupTestDB();
  });

  it('should return data', async () => {
    const response = await request(app)
      .get('/api/endpoint')
      .expect(200);

    expect(response.body).toMatchObject({ ... });
  });
});
```

### E2E Test Template
```typescript
import { test, expect } from '@playwright/test';

test.describe('User Flow', () => {
  test('should complete flow', async ({ page }) => {
    await page.goto('/');
    await page.click('[data-testid="button"]');
    await expect(page).toHaveURL('/next');
  });
});
```

## Notification Templates

### Test Failure
```bash
node scripts/notifications/google-chat.js test-failure '{
  "testName": "Test name",
  "testFile": "path/to/test.ts",
  "error": "Error message",
  "stackTrace": "Stack trace..."
}'
```

### Bug Detected
```bash
node scripts/notifications/google-chat.js bug-detected '{
  "severity": "critical",
  "title": "Bug title",
  "location": "file.ts:line",
  "description": "Description"
}'
```

## Coverage Thresholds

- **Unit Tests**: 80%+
- **Integration Tests**: 70%+
- **E2E Tests**: 60%+ (critical paths)

## Test Categories

### By Speed
- Unit: < 100ms per test
- Integration: < 1s per test
- E2E: < 30s per test

### By Priority
- P0 (Critical): Must pass before deploy
- P1 (High): Should pass before merge
- P2 (Medium): Nice to have
- P3 (Low): Optional

## Troubleshooting Quick Fixes

### Test Timeout
```typescript
test('slow test', async () => {
  // ...
}, 60000); // 60 second timeout
```

### Flaky Test
```typescript
test.describe.configure({ retries: 2 });
```

### Skip Test Temporarily
```typescript
test.skip('not ready', () => { ... });
```

### Focus on One Test
```typescript
test.only('debug this', () => { ... });
```

## Useful Links

- [Vitest Docs](https://vitest.dev)
- [Playwright Docs](https://playwright.dev)
- [Google Chat API](https://developers.google.com/chat)
- [Claude Code Docs](https://docs.anthropic.com/claude-code)

## Keyboard Shortcuts (Vitest Watch Mode)

- `a` - Run all tests
- `f` - Run only failed tests
- `t` - Filter by test name
- `q` - Quit watch mode
- `h` - Show help

## CI/CD Status Badges

Add to README:

```markdown
![CI](https://github.com/username/oeqa01/workflows/CI/badge.svg)
![Coverage](https://codecov.io/gh/username/oeqa01/branch/main/graph/badge.svg)
```

## Pro Tips

1. **Use Watch Mode**: `npm run test:watch` for rapid iteration
2. **Tag Tests**: Use `@critical`, `@smoke` tags for selective runs
3. **Parallel Tests**: Vitest runs in parallel by default
4. **Debug with UI**: `npx vitest --ui` for visual debugger
5. **Playwright Trace**: Use `--trace on` for debugging E2E
6. **RAG Search First**: Check patterns before writing tests
7. **Ask Claude**: When in doubt, ask for help!

---

**Pro Tip**: Bookmark this page for quick access to common commands and patterns!
