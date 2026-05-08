# Google Chat Integration Setup

## Overview

This guide shows how to set up Google Chat webhooks for receiving automated notifications from your QA pipeline.

## Step 1: Create Google Chat Space

1. Open Google Chat (https://chat.google.com)
2. Click **Create a space** or use an existing space
3. Name your space (e.g., "QA Alerts", "Test Notifications")
4. Add team members who should receive notifications

## Step 2: Create Incoming Webhook

### Method 1: Using Google Chat UI

1. In your Google Chat space, click the space name at the top
2. Select **Manage webhooks**
3. Click **Add webhook**
4. Configure the webhook:
   - **Name**: `OEQA01 QA Notifications`
   - **Avatar URL** (optional): Add an icon/logo
5. Click **Save**
6. Copy the webhook URL (format: `https://chat.googleapis.com/v1/spaces/.../messages?key=...`)

### Method 2: Using Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable **Google Chat API**
3. Create service account or use existing one
4. Generate webhook URL through API

## Step 3: Configure Environment Variables

### Local Development

Add to your `.env` file (create if doesn't exist):

```bash
# Google Chat Webhook
GOOGLE_CHAT_WEBHOOK_URL="https://chat.googleapis.com/v1/spaces/YOUR_SPACE_ID/messages?key=YOUR_KEY"
```

### GitHub Actions

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add secret:
   - **Name**: `GOOGLE_CHAT_WEBHOOK_URL`
   - **Value**: Your webhook URL
5. Click **Add secret**

### CI/CD Environments

For other CI/CD systems (GitLab, Jenkins, etc.), add the webhook URL as an environment variable according to your platform's documentation.

## Step 4: Test the Integration

### Test from Command Line

```bash
# Set the webhook URL
export GOOGLE_CHAT_WEBHOOK_URL="your-webhook-url"

# Test notification
node scripts/notifications/google-chat.js test-success '{
  "totalTests": 150,
  "duration": "2m 30s",
  "coverage": 85,
  "branch": "main",
  "reportUrl": "https://github.com/your-repo/actions/runs/123"
}'
```

You should see a formatted card in your Google Chat space.

### Test Different Notification Types

**Test Failure:**
```bash
node scripts/notifications/google-chat.js test-failure '{
  "testName": "User login flow",
  "testFile": "tests/auth.test.ts",
  "line": 42,
  "error": "Expected element to be visible",
  "duration": "5s",
  "reportUrl": "https://github.com/your-repo"
}'
```

**Coverage Drop:**
```bash
node scripts/notifications/google-chat.js coverage-drop '{
  "previousCoverage": 85,
  "currentCoverage": 78,
  "dropPercentage": 7,
  "uncoveredFiles": ["src/auth.ts", "src/payment.ts"],
  "reportUrl": "https://codecov.io/your-repo"
}'
```

**Bug Detected:**
```bash
node scripts/notifications/google-chat.js bug-detected '{
  "severity": "critical",
  "title": "Payment processing failure",
  "location": "src/payment/processor.ts:142",
  "description": "Race condition in payment confirmation",
  "affectedUsers": "~5%",
  "stackTrace": "Error: Timeout\n  at processPayment (processor.ts:142)",
  "detailsUrl": "https://github.com/your-repo/issues/123"
}'
```

**Deployment:**
```bash
node scripts/notifications/google-chat.js deployment '{
  "status": "success",
  "environment": "production",
  "version": "v1.2.3",
  "deployedBy": "GitHub Actions",
  "checks": ["Health check passed", "Smoke tests passed", "Database migrations applied"],
  "deploymentUrl": "https://github.com/your-repo/deployments"
}'
```

## Step 5: Integrate with Hooks

Hooks automatically trigger notifications. Configuration is in `.claude/hooks/config.json`:

```json
{
  "hooks": {
    "after-test-fail": {
      "notify": {
        "onComplete": "google-chat",
        "includeDetails": true
      }
    },
    "on-coverage-drop": {
      "notify": {
        "onTrigger": "google-chat"
      }
    }
  }
}
```

## Notification Types

### 1. Test Failure Notifications
- **Trigger**: When any test fails
- **Contains**: Test name, error message, file location, stack trace
- **Actions**: View report, view video (for E2E)

### 2. Test Success Notifications
- **Trigger**: When test suite passes
- **Contains**: Total tests, duration, coverage percentage
- **Actions**: View report

### 3. Coverage Drop Notifications
- **Trigger**: When coverage falls below threshold
- **Contains**: Previous/current coverage, drop percentage, uncovered files
- **Actions**: View coverage report

### 4. Bug Detected Notifications
- **Trigger**: When bug is detected in logs/monitoring
- **Contains**: Severity, location, description, affected users, stack trace
- **Actions**: View details, create GitHub issue

### 5. Deployment Notifications
- **Trigger**: On deployment completion
- **Contains**: Environment, version, status, checks
- **Actions**: View deployment

## Customization

### Custom Notification Cards

Edit `scripts/notifications/google-chat.js` to customize card appearance:

```javascript
function createCustomCard(data) {
  return {
    header: {
      title: '🎯 Custom Notification',
      subtitle: data.subtitle,
      imageUrl: 'your-logo-url',
    },
    sections: [
      {
        widgets: [
          {
            keyValue: {
              topLabel: 'Custom Field',
              content: data.customValue,
            },
          },
          // Add more widgets...
        ],
      },
    ],
  };
}
```

### Notification Filtering

Control which notifications are sent:

```json
{
  "notifications": {
    "google-chat": {
      "enabled": true,
      "filters": {
        "minSeverity": "high",
        "onlyOnFailure": false,
        "environments": ["production", "staging"]
      }
    }
  }
}
```

## Best Practices

### 1. Create Separate Spaces
- **Critical Alerts**: High severity, production issues
- **Test Results**: All test runs and coverage
- **Deployments**: Deployment status and health checks

### 2. Use @mentions
Configure mentioning specific team members for critical issues:

```javascript
{
  "text": "<users/USER_ID> Critical bug detected!"
}
```

### 3. Thread Conversations
Use `threadKey` to group related notifications:

```javascript
{
  "thread": { "threadKey": "test-run-123" },
  "cards": [...]
}
```

### 4. Rate Limiting
Avoid overwhelming the space with notifications:
- Batch multiple test failures into one notification
- Send summaries instead of individual alerts
- Use different spaces for different severity levels

## Troubleshooting

### Webhook Returns 400 Bad Request
- Verify the webhook URL is correct and not expired
- Check JSON payload is properly formatted
- Ensure card structure follows Google Chat API schema

### Notifications Not Appearing
- Check webhook URL is set in environment variables
- Verify Google Chat space still exists
- Check webhook hasn't been deleted
- Review GitHub Actions logs for errors

### Formatting Issues
- Test card JSON using [Card Builder](https://developers.google.com/chat/api/guides/message-formats/cards)
- Validate JSON syntax
- Check for special characters that need escaping

### Rate Limiting
- Google Chat has rate limits (default: 1 request/second)
- Implement exponential backoff for retries
- Batch notifications when possible

## Advanced Features

### Interactive Buttons
Add buttons that trigger actions:

```javascript
{
  "buttons": [
    {
      "textButton": {
        "text": "Approve Deploy",
        "onClick": {
          "action": {
            "actionMethodName": "approve_deploy",
            "parameters": [
              { "key": "environment", "value": "production" }
            ]
          }
        }
      }
    }
  ]
}
```

### Rich Formatting
Use HTML formatting in text paragraphs:

```javascript
{
  "textParagraph": {
    "text": "<b>Bold</b> <i>Italic</i> <code>Code</code> <a href='url'>Link</a>"
  }
}
```

### Images and Media
Include images in notifications:

```javascript
{
  "image": {
    "imageUrl": "https://example.com/chart.png",
    "onClick": {
      "openLink": { "url": "https://example.com" }
    }
  }
}
```

## Security Considerations

1. **Keep Webhook URLs Secret**
   - Never commit webhook URLs to version control
   - Use environment variables or secrets management
   - Rotate webhooks periodically

2. **Validate Inputs**
   - Sanitize data before sending to webhook
   - Avoid sending sensitive information (passwords, keys)
   - Be cautious with user-generated content

3. **Access Control**
   - Limit who can access Google Chat spaces
   - Use separate webhooks for different environments
   - Monitor webhook usage

## Resources

- [Google Chat API Documentation](https://developers.google.com/chat/api)
- [Card Builder Tool](https://developers.google.com/chat/api/guides/message-formats/cards)
- [Webhook Guide](https://developers.google.com/chat/how-tos/webhooks)
- [Best Practices](https://developers.google.com/chat/api/guides/best-practices)
