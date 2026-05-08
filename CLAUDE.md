# OEQA01 - Elite QA Automation Project

## Project Context

This is an elite QA automation project leveraging Claude Code's advanced features:
- **Skills**: Encapsulated knowledge loaded on-demand
- **Agents**: Specialized sub-agents for different QA tasks
- **Hooks**: Deterministic automation triggers
- **MCP**: Protocol integration (Playwright, APIs)
- **RAG**: Retrieval-Augmented Generation for efficient context

## Architecture Overview

```
├── .claude/               # Claude Code configuration
│   ├── skills/           # On-demand QA knowledge (test-strategy, generator, etc.)
│   ├── agents/           # Specialized QA agents
│   └── hooks/            # Automation triggers
├── tests/                # Test suites (unit, integration, e2e, visual)
├── rag/                  # Knowledge base with RAG indexing
├── .github/workflows/    # CI/CD pipelines
└── scripts/              # Automation and notification scripts
```

## Key Features

### 1. Skills (Loaded on Trigger)
- `test-strategy`: Analyzes and defines testing strategies
- `test-generator`: Generates tests from code/specs
- `bug-analyzer`: Root cause analysis and pattern detection
- `playwright-automation`: E2E test automation
- `bmad-tea`: ⭐ **BMAD Test Architect Enterprise** - Risk-based test strategy, quality scoring (5 dimensions), and quality gate decisions (PASS/CONCERNS/FAIL/WAIVED)
- `bmad-analyst-tea`: ⭐⭐ **BMAD Analyst + TEA (Integrated)** - Business analysis + technical risk assessment in single workflow. Use for comprehensive site analysis and bug hunting.

### 2. Agents (Specialized Context)
- **Test Orchestrator**: Coordinates testing strategy
- **Bug Hunter**: Identifies and analyzes bugs
- **Coverage Guardian**: Monitors and improves coverage

### 3. Hooks (Deterministic Automation)
- `pre-commit`: Run tests and linting
- `post-test-fail`: Auto-debug and report
- `post-deploy`: Smoke tests and notifications

### 4. Notifications
- Google Chat integration for test results
- GitHub Actions status updates
- Slack webhooks (optional)

## Getting Started

1. Review `.claude/skills/` for available QA capabilities
2. Check `.claude/hooks/config.json` for automation triggers
3. Configure MCP servers in `.claude/mcp.json`
4. Set up GitHub Actions secrets for notifications
5. Run `npm install` to install dependencies

## Testing Strategy

- **Unit Tests**: Fast, isolated, comprehensive (target: 80%+ coverage)
- **Integration Tests**: API and service layer validation
- **E2E Tests**: Critical user flows with Playwright
- **Visual Tests**: Screenshot regression testing
- **Performance Tests**: Load testing and benchmarks

## RAG Knowledge Base

The `rag/` directory contains indexed test knowledge:
- Historical test patterns
- Bug case studies
- Best practices
- Project-specific test templates

This enables efficient context retrieval without bloating the main context window.

## CI/CD Pipeline

GitHub Actions automates:
- Test execution on PR
- Coverage reporting
- Visual regression checks
- Deployment smoke tests
- Google Chat notifications

## BMAD Method Integration

This project implements the **BMAD Method** (Build More Architect Dreams) - an AI-driven development framework with specialized agents:

### TEA (Test Architect Enterprise)
**Primary skill for QA in this project**: `bmad-tea`

**Use TEA for**:
- **Risk Assessment**: Classify components as P0/P1/P2/P3 based on 5 risk factors
- **Test Quality Scoring**: Evaluate tests on 5 dimensions (Coverage, Reliability, Maintainability, Performance, Clarity)
- **Quality Gate Decisions**: Make evidence-based PASS/CONCERNS/FAIL/WAIVED decisions
- **Test Strategy**: Define what to test and how based on risk

**Invoke TEA**:
- "Load TEA and analyze test quality for [component]"
- "TEA, assess risk for [feature]"
- "TEA, make quality gate decision"
- "TEA, define test strategy"

**TEA provides**:
- Objective quality scores (0-10 scale)
- Risk-based prioritization
- Evidence-based recommendations
- Consistent quality standards

**Documentation**: See `docs/BMAD_IMPLEMENTATION_PLAN.md` for complete BMAD methodology

### Analyst-TEA (Integrated Analysis)
**Comprehensive skill**: `bmad-analyst-tea`

**Use Analyst-TEA for**:
- **Site Analysis**: Comprehensive analysis of new sites/applications
- **Bug Hunting**: Identify bugs with business + technical context
- **Full Assessment**: Business impact + technical risk in one workflow

**Two-Phase Workflow**:
1. **Phase 1 (Analyst)**: Business context, user journeys, business impact, opportunities/problems
2. **Phase 2 (TEA)**: Technical risk, test strategy, quality scoring, gate decision

**Invoke Analyst-TEA**:
- "Load analyst-tea and analyze [site]"
- "BMAD analyze www.example.com"
- "Full analysis of [component]"

**Analyst-TEA provides**:
- Business context and user journey mapping
- Component prioritization by business value
- Technical risk assessment informed by business impact
- Integrated test strategy aligned with business goals
- Quality gate decisions with business justification

**Token Efficiency**: ~30% savings vs using Analyst + TEA separately (shared context)

**When to use which**:
- Use `bmad-analyst-tea`: New site analysis, bug hunting, comprehensive assessment
- Use `bmad-tea`: Quick quality scoring, gate decisions, test review only

## Notes for Claude

- Keep main context lean by using skills for deep knowledge
- Use RAG retrieval for similar test patterns
- Leverage hooks for consistent automation
- MCP Playwright loads only when UI testing is needed
- Use Haiku for quick tasks, Sonnet for complex analysis
- **Use TEA (bmad-tea) for all test quality and risk decisions**
