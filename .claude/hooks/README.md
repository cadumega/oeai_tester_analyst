# Hooks Configuration

Hooks provide deterministic automation triggers throughout the testing lifecycle.

## Available Hooks

### Git Lifecycle Hooks

#### `pre-commit`
**Trigger**: Before each git commit
**Purpose**: Ensure code quality before committing
- Runs linting
- Executes unit tests
- Checks for breaking changes
- Notifies on errors

#### `post-commit`
**Trigger**: After successful commit
**Purpose**: Update metrics and documentation
- Generates coverage reports
- Updates changelog
- Syncs with CI/CD

### Test Lifecycle Hooks

#### `after-test-fail`
**Trigger**: When any test fails
**Purpose**: Automatic debugging and analysis
- Captures failure details
- Generates debug traces
- Triggers `bug-analyzer` skill
- Sends Google Chat notification

#### `after-test-generation`
**Trigger**: After new tests are created
**Purpose**: Validate new tests
- Runs newly generated tests
- Calculates coverage impact
- Reports results to team

### Deployment Hooks

#### `pre-deploy`
**Trigger**: Before deployment
**Purpose**: Final validation gate
- Runs full test suite
- Executes critical E2E tests
- Validates build
- Blocks deploy on failure

#### `post-deploy`
**Trigger**: After successful deployment
**Purpose**: Production validation
- Smoke tests
- Health checks
- Performance monitoring
- Notifies team of deployment status

### Monitoring Hooks

#### `on-bug-detected`
**Trigger**: Bug detected in logs/monitoring
**Purpose**: Immediate analysis and response
- Triggers `bug-analyzer` skill
- Collects logs and traces
- Sends critical alert
- Creates bug report

#### `on-coverage-drop`
**Trigger**: Coverage falls below threshold
**Purpose**: Maintain quality standards
- Alerts team immediately
- Triggers `test-strategy` skill
- Suggests areas needing tests

### Scheduled Hooks

#### `nightly-test-run`
**Schedule**: Daily at 2 AM
**Purpose**: Comprehensive testing
- Full test suite (unit, integration, E2E)
- Visual regression tests
- Performance tests
- Generates detailed report

## Notification Channels

### Google Chat
Primary notification channel for all important events.

**Configuration**:
```bash
export GOOGLE_CHAT_WEBHOOK_URL="https://chat.googleapis.com/v1/spaces/.../messages?key=..."
```

**Features**:
- Threaded conversations
- Rich formatting with cards
- @mentions for critical issues
- Inline test reports

**Example Notification**:
```
🔴 Test Failed - Payment Processing

File: src/payment/processor.ts:142
Test: "should handle payment confirmation"
Error: Timeout waiting for payment webhook

Stack Trace: [View Details]
Coverage Impact: -2.3%

[View Full Report] [Trigger Bug Analyzer]
```

### GitHub Comments
Automated PR comments with test results.

**Configuration**:
```bash
export GITHUB_TOKEN="ghp_..."
```

**Features**:
- Test results on PRs
- Coverage diff
- Visual regression diffs
- Performance metrics

### Slack (Optional)
Alternative notification channel.

**Configuration**:
```bash
export SLACK_WEBHOOK_URL="https://hooks.slack.com/services/..."
```

## Custom Hooks

You can add custom hooks in `config.json`:

```json
{
  "hooks": {
    "custom-hook-name": {
      "description": "What this hook does",
      "trigger": "when-it-triggers",
      "commands": ["command1", "command2"],
      "notify": {
        "onComplete": "google-chat"
      }
    }
  }
}
```

## Hook Execution Flow

```
Event Occurs
    ↓
Hook Triggered
    ↓
Run Commands (sequential or parallel)
    ↓
Skill Triggered (if configured)
    ↓
Notification Sent
    ↓
Log Results
```

## Best Practices

1. **Keep Hooks Fast**: Pre-commit hooks should complete in <30s
2. **Fail Gracefully**: Use `stopOnError: false` for non-critical hooks
3. **Notify Appropriately**: Only send notifications for important events
4. **Test Hooks**: Manually trigger hooks during development
5. **Document Custom Hooks**: Add clear descriptions

## Troubleshooting

### Hook Not Triggering
- Check hook name matches event
- Verify commands are executable
- Check for syntax errors in config.json

### Notifications Not Sending
- Verify webhook URL is correct
- Check environment variables are set
- Test webhook manually with curl

### Commands Failing
- Run commands manually to debug
- Check PATH and environment
- Verify dependencies are installed

## Environment Variables

Required environment variables:

```bash
# Google Chat
export GOOGLE_CHAT_WEBHOOK_URL="your-webhook-url"

# GitHub (for PR comments)
export GITHUB_TOKEN="your-github-token"

# Optional: Slack
export SLACK_WEBHOOK_URL="your-slack-webhook"
```

Add these to `.env` file (not committed) or CI/CD secrets.
