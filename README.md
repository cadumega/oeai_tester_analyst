# OEQA01 - Elite QA Automation Framework

A comprehensive, enterprise-grade QA automation framework powered by Claude Code, featuring Skills, Agents, Hooks, MCP integration, and RAG-based knowledge retrieval.

## Features

- **Skills**: Encapsulated testing knowledge loaded on-demand
- **Agents**: Specialized sub-agents for different QA tasks
- **Hooks**: Deterministic automation triggers
- **MCP**: Model Context Protocol integration (Playwright, APIs, etc.)
- **RAG**: Retrieval-Augmented Generation for efficient context
- **CI/CD**: Complete GitHub Actions pipelines
- **Notifications**: Google Chat integration for real-time alerts

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Claude Code                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Skills (On-Demand)                  │   │
│  │  • test-strategy    • bug-analyzer              │   │
│  │  • test-generator   • playwright-automation     │   │
│  │  • bmad-tea ⭐      (BMAD Test Architect)       │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │         Agents (Specialized Context)            │   │
│  │  • Test Orchestrator  • Bug Hunter              │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │       Hooks (Deterministic Automation)          │   │
│  │  • pre-commit  • after-test-fail                │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    MCP Servers                          │
│  Playwright | GitHub | Filesystem | Database            │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  RAG Knowledge Base                     │
│  Test Patterns | Bug Cases | Best Practices             │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                 CI/CD & Notifications                   │
│  GitHub Actions | Google Chat | Coverage Reports        │
└─────────────────────────────────────────────────────────┘
```

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- Claude Code CLI installed
- Git
- (Optional) Docker for database testing

### Installation

1. **Clone or navigate to the project**:
   ```bash
   cd ~/Documents/oeqa01
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env and add your values
   ```

4. **Configure Google Chat webhook** (optional but recommended):
   - Follow guide: `docs/google-chat-setup.md`
   - Add webhook URL to `.env`

5. **Install Playwright** (for E2E tests):
   ```bash
   npx playwright install --with-deps
   ```

### First Test Run

```bash
# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run E2E tests (requires app running)
npm run test:e2e

# Run all tests
npm run test:all
```

## 📚 Documentation

**Complete documentation**: [docs/INDEX.md](docs/INDEX.md)

### Quick Links
- **[BMAD Implementation Plan](docs/BMAD_IMPLEMENTATION_PLAN.md)** - Methodology & roadmap
- **[Getting Started](docs/GETTING_STARTED.md)** - Setup guide
- **[Quick Reference](docs/QUICK_REFERENCE.md)** - Commands & skills
- **[RAG Knowledge Base](rag/README.md)** - Accumulated analyses
- **[Google Chat Setup](docs/google-chat-setup.md)** - Notifications

### BMAD Skills
- **bmad-analyst-tea** ⭐⭐ - Integrated business + technical analysis
- **bmad-tea** ⭐ - Technical risk assessment & quality scoring
- See [docs/INDEX.md](docs/INDEX.md) for complete skills list

## Project Structure

```
oeqa01/
├── .claude/                    # Claude Code configuration
│   ├── skills/                # Testing skills (loaded on-demand)
│   │   ├── test-strategy.md
│   │   ├── test-generator.md
│   │   ├── bug-analyzer.md
│   │   └── playwright-automation.md
│   ├── agents/                # Specialized agents
│   ├── hooks/                 # Automation hooks
│   │   ├── config.json
│   │   └── README.md
│   └── mcp.json               # MCP server configuration
│
├── tests/                     # Test suites
│   ├── unit/                  # Unit tests
│   ├── integration/           # Integration tests
│   ├── e2e/                   # End-to-end tests
│   └── visual/                # Visual regression tests
│
├── rag/                       # RAG knowledge base
│   ├── knowledge-base/        # Source documents
│   │   ├── test-patterns/
│   │   ├── bug-cases/
│   │   └── best-practices/
│   ├── embeddings/            # Vector representations
│   └── retrieval/             # Search logic
│
├── .github/workflows/         # CI/CD pipelines
│   ├── ci.yml                 # Main CI pipeline
│   └── nightly-tests.yml      # Comprehensive nightly tests
│
├── scripts/                   # Automation scripts
│   └── notifications/         # Notification scripts
│       └── google-chat.js
│
├── docs/                      # Documentation
│   ├── google-chat-setup.md
│   └── ...
│
├── CLAUDE.md                  # Main context for Claude
├── README.md                  # This file
└── package.json               # Dependencies and scripts
```

## Using Skills

Skills are loaded automatically when you trigger them with specific phrases:

### Test Strategy Skill
```
"define test strategy for payment module"
"what should I test for user authentication"
"create a test plan for checkout flow"
```

### Test Generator Skill
```
"generate tests for calculateDiscount function"
"create e2e test for login flow"
"write integration test for /api/users endpoint"
```

### Bug Analyzer Skill
```
"analyze this bug"
"why is payment processing failing"
"investigate the race condition"
"root cause analysis for authentication error"
```

### Playwright Automation Skill
```
"automate checkout flow"
"create e2e test for shopping cart"
"test responsive design"
"run accessibility tests"
```

## Using Hooks

Hooks run automatically based on triggers:

- **pre-commit**: Runs linting and tests before each commit
- **after-test-fail**: Auto-debugs and creates bug report
- **pre-deploy**: Full test suite before deployment
- **post-deploy**: Smoke tests after deployment
- **nightly-test-run**: Comprehensive tests at 2 AM daily

Configure hooks in `.claude/hooks/config.json`

## RAG Knowledge Base

The RAG system provides efficient context retrieval:

### Adding New Test Patterns

```bash
# Add a new test pattern
echo "# New Test Pattern" > rag/knowledge-base/test-patterns/my-pattern.md

# Re-index
npm run rag:index
```

### Querying Knowledge Base

```bash
# Search for similar patterns
npm run rag:search "payment validation test"
```

Skills automatically query RAG before generating tests or analyses.

## CI/CD Pipeline

### GitHub Actions Workflows

**CI Pipeline** (`.github/workflows/ci.yml`):
- Runs on every push and PR
- Executes lint, unit, integration, and E2E tests
- Uploads coverage reports
- Sends Google Chat notifications

**Nightly Tests** (`.github/workflows/nightly-tests.yml`):
- Runs comprehensive test suite daily at 2 AM
- Includes performance and visual regression tests
- Detects flaky tests
- Sends detailed reports

### Setting Up CI/CD

1. **Add secrets to GitHub**:
   - `GOOGLE_CHAT_WEBHOOK_URL`: Your webhook URL
   - `CODECOV_TOKEN`: For coverage reports (optional)
   - `SNYK_TOKEN`: For security scanning (optional)

2. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/oeqa01.git
   git push -u origin main
   ```

3. **Verify workflows**:
   - Go to **Actions** tab in GitHub
   - Watch CI pipeline execute
   - Check Google Chat for notifications

## Google Chat Notifications

Get real-time alerts for:

- Test failures with stack traces
- Test success with coverage metrics
- Coverage drops below threshold
- Critical bugs detected
- Deployment status

Setup guide: `docs/google-chat-setup.md`

### Manual Notification Testing

```bash
node scripts/notifications/google-chat.js test-failure '{
  "testName": "User login",
  "error": "Element not found",
  "testFile": "tests/auth.test.ts"
}'
```

## MCP Integration

Model Context Protocol servers provide specialized capabilities:

- **Playwright**: Browser automation for E2E testing
- **GitHub**: Issues, PRs, and CI/CD integration
- **Filesystem**: File operations for test artifacts
- **Fetch**: HTTP requests for API testing

MCP servers are loaded on-demand when triggered by skills.

## Testing Strategy

### Test Pyramid

```
       /\
      /E2E\       10-20% - Critical user flows
     /------\
    /  INT   \    20-30% - API and service layer
   /----------\
  /   UNIT     \  50-70% - Business logic
 /--------------\
```

### Coverage Targets

- **Unit Tests**: 80%+ coverage
- **Integration Tests**: 70%+ coverage
- **E2E Tests**: Critical flows only

### Test Types

1. **Unit Tests**: Fast, isolated, comprehensive
2. **Integration Tests**: API endpoints, database, services
3. **E2E Tests**: Critical user journeys with Playwright
4. **Visual Tests**: Screenshot regression testing
5. **Performance Tests**: Load testing and benchmarks

## Best Practices

### Testing

- Write tests before fixing bugs (TDD for bug fixes)
- One assertion per test when possible
- Use descriptive test names
- Keep tests isolated and independent
- Mock external dependencies
- Use test data builders/factories

### Code Quality

- Run pre-commit hooks (`npm run lint` + tests)
- Maintain high coverage (80%+)
- Review coverage reports regularly
- Fix flaky tests immediately
- Keep tests fast (unit tests < 100ms)

### CI/CD

- All tests must pass before merging
- Review coverage impact on PRs
- Monitor test execution time
- Address flaky tests proactively
- Use deployment gates for production

## Common Commands

```bash
# Testing
npm run test:unit              # Unit tests
npm run test:integration       # Integration tests
npm run test:e2e               # E2E tests (Playwright)
npm run test:visual            # Visual regression
npm run test:all               # All tests
npm run test:watch             # Watch mode
npm run test:coverage          # With coverage

# Code Quality
npm run lint                   # Run ESLint
npm run lint:fix               # Auto-fix issues
npm run format                 # Format code
npm run format:check           # Check formatting

# RAG
npm run rag:index              # Re-index knowledge base
npm run rag:search "query"     # Search patterns

# Notifications
npm run notify:test-success    # Test success notification
npm run notify:test-fail       # Test failure notification
npm run notify:bug             # Bug detected notification

# Build & Deploy
npm run build                  # Build application
npm run start                  # Start application
npm run start:test             # Start in test mode
```

## Troubleshooting

### Tests Failing

1. Check test output for specific errors
2. Run tests in watch mode: `npm run test:watch`
3. Trigger `bug-analyzer` skill: "analyze this test failure"
4. Review logs and stack traces
5. Check Google Chat for detailed notifications

### Hooks Not Running

1. Verify `.claude/hooks/config.json` syntax
2. Check environment variables are set
3. Ensure commands are executable
4. Review Claude Code hooks documentation

### Notifications Not Sending

1. Verify `GOOGLE_CHAT_WEBHOOK_URL` is set
2. Test webhook manually: `curl $GOOGLE_CHAT_WEBHOOK_URL`
3. Check Google Chat space still exists
4. Review script output for errors

### RAG Not Finding Patterns

1. Re-index knowledge base: `npm run rag:index`
2. Check chunk quality in `rag/knowledge-base/`
3. Adjust similarity threshold
4. Add more examples to knowledge base

## Contributing

1. Create a feature branch
2. Write tests for new functionality
3. Ensure all tests pass
4. Run linting and formatting
5. Update documentation
6. Submit pull request

## Documentation

- [CLAUDE.md](CLAUDE.md) - Main context for Claude Code
- [Google Chat Setup](docs/google-chat-setup.md) - Webhook configuration
- [Hooks README](.claude/hooks/README.md) - Hook configuration guide
- [RAG README](rag/README.md) - RAG system documentation
- [Skills](.claude/skills/) - Individual skill documentation

## Resources

- [Claude Code Documentation](https://docs.anthropic.com/claude-code)
- [Playwright Documentation](https://playwright.dev)
- [Vitest Documentation](https://vitest.dev)
- [Google Chat API](https://developers.google.com/chat)

## Support

For issues or questions:
- Review documentation in `docs/`
- Check skills in `.claude/skills/`
- Ask Claude: "How do I..."
- Create GitHub issue

## License

[Your License Here]

---

Built with ❤️ using Claude Code
