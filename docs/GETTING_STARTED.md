# Getting Started with OEQA01

Complete guide to set up and start using the Elite QA Automation Framework.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Configuration](#configuration)
4. [Your First Test](#your-first-test)
5. [Using Claude Code](#using-claude-code)
6. [CI/CD Setup](#cicd-setup)
7. [Next Steps](#next-steps)

## Prerequisites

### Required

- **Node.js 20+**: [Download](https://nodejs.org/)
  ```bash
  node --version  # Should be v20.0.0 or higher
  ```

- **npm 10+**: Comes with Node.js
  ```bash
  npm --version  # Should be v10.0.0 or higher
  ```

- **Git**: [Download](https://git-scm.com/)
  ```bash
  git --version
  ```

- **Claude Code CLI**: [Installation Guide](https://docs.anthropic.com/claude-code)
  ```bash
  claude --version
  ```

### Optional but Recommended

- **Docker**: For database testing
- **VS Code**: With Claude Code extension
- **Google Chat**: For notifications

## Initial Setup

### 1. Navigate to Project

```bash
cd ~/Documents/oeqa01
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Vitest (unit/integration testing)
- Playwright (E2E testing)
- ESLint & Prettier (code quality)
- TypeScript
- Testing utilities

### 3. Install Playwright Browsers

```bash
npx playwright install --with-deps
```

This downloads Chromium, Firefox, and WebKit browsers for E2E testing.

### 4. Configure Environment

```bash
# Copy example environment file
cp .env.example .env

# Edit with your values
nano .env  # or use your preferred editor
```

**Minimum configuration**:
```bash
NODE_ENV=test
BASE_URL=http://localhost:3000
```

### 5. Verify Installation

```bash
# Run sample unit test
npm run test:unit

# Check linting
npm run lint

# Verify Playwright
npx playwright --version
```

## Configuration

### Google Chat Integration (Recommended)

1. **Create a Google Chat Space**:
   - Go to [Google Chat](https://chat.google.com)
   - Create a new space or use existing one
   - Name it "QA Alerts" or similar

2. **Create Webhook**:
   - Click space name → **Manage webhooks**
   - Click **Add webhook**
   - Name: "OEQA01 Notifications"
   - Copy the webhook URL

3. **Add to Environment**:
   ```bash
   # In .env file
   GOOGLE_CHAT_WEBHOOK_URL="https://chat.googleapis.com/v1/spaces/.../messages?key=..."
   ```

4. **Test Notification**:
   ```bash
   npm run notify:test-success
   ```

   You should see a card in your Google Chat space!

### GitHub Integration (For CI/CD)

1. **Create GitHub Token**:
   - Go to [GitHub Settings → Tokens](https://github.com/settings/tokens)
   - Click **Generate new token (classic)**
   - Select scopes: `repo`, `workflow`
   - Copy token

2. **Add to Environment**:
   ```bash
   # In .env file
   GITHUB_TOKEN=ghp_your_token_here
   ```

### Database Setup (For Integration Tests)

If you're testing with a real database:

```bash
# Option 1: Use Docker
docker run -d \
  --name oeqa-postgres \
  -e POSTGRES_USER=test \
  -e POSTGRES_PASSWORD=test \
  -e POSTGRES_DB=testdb \
  -p 5432:5432 \
  postgres:16

# Option 2: Use local PostgreSQL
createdb testdb

# Add to .env
DATABASE_URL=postgresql://test:test@localhost:5432/testdb
```

## Your First Test

### 1. Create a Simple Function

```bash
# Create src directory if it doesn't exist
mkdir -p src

# Create a simple function
cat > src/calculator.ts << 'EOF'
export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}
EOF
```

### 2. Generate Tests Using Claude

Open Claude Code in this directory:

```bash
claude
```

Then ask:

```
generate tests for src/calculator.ts
```

Claude will use the `test-generator` skill to create comprehensive tests!

### 3. Or Create Tests Manually

```bash
cat > tests/unit/calculator.test.ts << 'EOF'
import { describe, it, expect } from 'vitest';
import { add, multiply } from '../../src/calculator';

describe('Calculator', () => {
  describe('add', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('should handle negative numbers', () => {
      expect(add(-2, 3)).toBe(1);
      expect(add(2, -3)).toBe(-1);
    });

    it('should handle zero', () => {
      expect(add(0, 5)).toBe(5);
      expect(add(5, 0)).toBe(5);
    });
  });

  describe('multiply', () => {
    it('should multiply two numbers', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    it('should handle zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });
});
EOF
```

### 4. Run Your Tests

```bash
# Run all unit tests
npm run test:unit

# Run in watch mode (auto-rerun on changes)
npm run test:watch

# Run with coverage
npm run test:coverage
```

You should see:
```
✓ tests/unit/calculator.test.ts (5 tests)
  ✓ Calculator
    ✓ add (3 tests)
    ✓ multiply (2 tests)

Test Files  1 passed (1)
     Tests  5 passed (5)
```

## Using Claude Code

### Opening Claude in This Project

```bash
# From project directory
claude

# Or specify path
claude ~/Documents/oeqa01
```

### Using Skills

Claude automatically loads skills based on your requests:

**Generate Tests**:
```
generate tests for src/payment.ts
```
→ Triggers `test-generator` skill

**Define Strategy**:
```
define test strategy for checkout flow
```
→ Triggers `test-strategy` skill

**Analyze Bugs**:
```
analyze why payment tests are failing
```
→ Triggers `bug-analyzer` skill

**E2E Automation**:
```
create e2e test for user login
```
→ Triggers `playwright-automation` skill

### Example Conversation

```
You: I need to test the user authentication module

Claude: I'll help you create a comprehensive test strategy for authentication.
[test-strategy skill loads]

Let me analyze your authentication module first...
[Reads relevant files]

Based on the code, here's the test strategy:

1. Unit Tests (Priority 1):
   - Password hashing validation
   - Token generation
   - Session management

2. Integration Tests (Priority 1):
   - POST /api/auth/login
   - POST /api/auth/logout
   - GET /api/auth/verify

3. E2E Tests (Priority 1):
   - Complete login flow
   - Session persistence
   - Invalid credentials handling

Would you like me to generate these tests?

You: Yes, start with unit tests

Claude: [test-generator skill loads]
Creating unit tests for authentication...
[Creates test files]

Tests created! Running them now...
[Executes tests via hook]

All tests passed! Coverage: 85%
```

## CI/CD Setup

### 1. Initialize Git Repository

```bash
git init
git add .
git commit -m "Initial commit: OEQA01 Elite QA Framework"
```

### 2. Create GitHub Repository

```bash
# Using GitHub CLI
gh repo create oeqa01 --public --source=. --remote=origin --push

# Or manually:
# 1. Go to github.com/new
# 2. Create repository
# 3. Follow instructions to push
```

### 3. Add GitHub Secrets

Go to: **Settings** → **Secrets and variables** → **Actions**

Add secrets:
- `GOOGLE_CHAT_WEBHOOK_URL`: Your webhook URL
- `CODECOV_TOKEN`: (Optional) For coverage reports
- `SNYK_TOKEN`: (Optional) For security scanning

### 4. Push and Watch CI Run

```bash
git push -u origin main
```

Go to **Actions** tab to see:
- Linting
- Unit tests
- Integration tests
- E2E tests
- Coverage reports

### 5. Check Google Chat

You should receive a notification with CI results!

## Next Steps

### 1. Explore Skills

Read skill documentation:
```bash
cat .claude/skills/test-strategy.md
cat .claude/skills/test-generator.md
cat .claude/skills/bug-analyzer.md
cat .claude/skills/playwright-automation.md
```

### 2. Configure Hooks

Edit `.claude/hooks/config.json` to customize automation:
- Add pre-commit checks
- Configure notifications
- Set up deployment gates

### 3. Add Test Patterns to RAG

```bash
# Add your project's test patterns
echo "# My Test Pattern" > rag/knowledge-base/test-patterns/my-pattern.md

# Re-index
npm run rag:index
```

### 4. Create Your First E2E Test

```bash
# Ask Claude
"create e2e test for [your feature]"

# Or manually
npx playwright codegen http://localhost:3000
```

### 5. Set Up Nightly Tests

The nightly test workflow runs automatically at 2 AM.

To test it manually:
```bash
# Go to GitHub Actions
# Select "Nightly Tests"
# Click "Run workflow"
```

### 6. Monitor Coverage

```bash
# Generate HTML report
npm run coverage:report

# Open in browser
open coverage/index.html
```

### 7. Add More MCP Servers

Edit `.claude/mcp.json` to add more capabilities:
- Database server for SQL queries
- API server for endpoint testing
- Custom servers for your needs

## Common Issues

### Tests Failing

**Issue**: `Cannot find module 'src/calculator'`

**Solution**:
```bash
# Check your tsconfig.json paths
# Or use relative imports
import { add } from '../../src/calculator';
```

### Playwright Installation Fails

**Issue**: Browser download fails

**Solution**:
```bash
# Use system browsers
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install

# Then install manually
npx playwright install
```

### Google Chat Notifications Not Working

**Issue**: No notifications appearing

**Solution**:
1. Verify webhook URL is correct
2. Test manually:
   ```bash
   curl -X POST "$GOOGLE_CHAT_WEBHOOK_URL" \
     -H "Content-Type: application/json" \
     -d '{"text": "Test"}'
   ```
3. Check webhook wasn't deleted in Google Chat

### CI/CD Not Running

**Issue**: GitHub Actions not triggering

**Solution**:
1. Check `.github/workflows/` files exist
2. Verify you pushed to `main` or `develop` branch
3. Check repository settings: Actions are enabled

## Getting Help

### Ask Claude

Claude is your expert QA assistant:
```
"how do I test async functions?"
"what's the best way to mock external APIs?"
"debug this test failure: [paste error]"
```

### Documentation

- [Main README](../README.md)
- [CLAUDE.md](../CLAUDE.md) - Context for Claude
- [Google Chat Setup](google-chat-setup.md)
- [Hooks README](../.claude/hooks/README.md)
- [RAG README](../rag/README.md)

### Community

- GitHub Issues: Report problems
- GitHub Discussions: Ask questions
- Claude Code Docs: Official documentation

## Quick Reference

```bash
# Testing
npm run test:unit              # Fast unit tests
npm run test:integration       # Integration tests
npm run test:e2e               # E2E with Playwright
npm run test:watch             # Watch mode
npm run test:coverage          # With coverage

# Code Quality
npm run lint                   # Check code
npm run lint:fix               # Auto-fix
npm run format                 # Format code

# Notifications
npm run notify:test-success    # Manual notification
npm run notify:test-fail       # Test failure alert

# Development
npm run test:watch             # Auto-rerun tests
npm run test:debug             # Debug tests
```

## What's Next?

You're ready to build elite QA automation! Start by:

1. ✅ Running your first tests
2. ✅ Configuring Google Chat
3. ✅ Setting up CI/CD
4. ✅ Exploring skills with Claude
5. ✅ Writing your first E2E test

Happy testing! 🚀
