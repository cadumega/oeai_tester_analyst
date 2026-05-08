---
name: bug-analyzer
description: Deep analysis of bugs, root cause identification, and pattern detection
trigger:
  - "analyze bug"
  - "debug this"
  - "why is this failing"
  - "investigate error"
  - "root cause"
model: sonnet
priority: high
---

# Bug Analyzer Skill

## Purpose
Performs deep analysis of bugs, identifies root causes, detects patterns, and suggests comprehensive fixes with tests.

## Capabilities

### 1. Root Cause Analysis
- Trace error through call stack
- Identify triggering conditions
- Find related code issues
- Detect cascading failures

### 2. Pattern Detection
- Identify recurring bug patterns
- Correlate with historical bugs (via RAG)
- Detect anti-patterns in code
- Find similar issues in codebase

### 3. Impact Assessment
- Severity classification (Critical, High, Medium, Low)
- Affected user scenarios
- Data integrity risks
- Security implications

### 4. Fix Suggestions
- Propose multiple solution approaches
- Include trade-off analysis
- Provide implementation steps
- Generate regression tests

## Analysis Framework

### Step 1: Symptom Collection
```
- Error message/stack trace
- Reproduction steps
- Environment details
- User reports/logs
```

### Step 2: Investigation
```
- Code path analysis
- Dependency checking
- State examination
- Edge case identification
```

### Step 3: Root Cause
```
- Identify actual cause (not just symptom)
- Find contributing factors
- Check for race conditions
- Validate assumptions
```

### Step 4: Solution Design
```
- Propose fixes
- Consider side effects
- Plan test coverage
- Define validation criteria
```

## Example Output

```markdown
## Bug Analysis: Payment Processing Failure

### Severity: 🔴 CRITICAL
- **Impact**: Users cannot complete checkout
- **Affected**: ~5% of transactions
- **Data Risk**: Potential duplicate charges

### Root Cause
The issue occurs in `src/payment/processor.ts:142` where async payment
confirmation is not properly awaited, causing race condition.

**Code Location**: `src/payment/processor.ts:142-156`

### Triggering Conditions
1. High server load (>200ms API latency)
2. User clicks "Pay" button rapidly
3. Payment gateway slow response

### Related Issues
- Similar pattern found in `src/orders/confirmation.ts` (via RAG)
- Historical bug #234 had same root cause in different module

### Proposed Fix

**Option 1: Add Proper Async/Await (Recommended)**
```typescript
// Before (buggy)
const result = processPayment(order);
await confirmOrder(order.id);

// After (fixed)
const result = await processPayment(order);
await confirmOrder(order.id);
```

**Option 2: Add Mutex Lock**
- More complex but prevents all race conditions
- Trade-off: Slightly slower but more robust

### Required Tests
1. Unit test for race condition scenario
2. Integration test with simulated latency
3. E2E test with rapid button clicks

### Prevention
- Add ESLint rule for floating promises
- Code review checklist for async patterns
- Performance monitoring for slow payment flows
```

## Bug Classification

### Critical (P0)
- Data loss or corruption
- Security vulnerabilities
- Payment/financial issues
- Complete feature breakdown

### High (P1)
- Major feature degradation
- Poor user experience
- Performance issues
- Incorrect calculations

### Medium (P2)
- Minor UX issues
- Edge case failures
- Cosmetic problems
- Non-critical errors

### Low (P3)
- Code quality issues
- Documentation gaps
- Minor optimizations

## RAG Integration

Retrieves from knowledge base:
- Similar historical bugs and fixes
- Common patterns in the codebase
- Related issues in same module
- Best practice solutions

## Workflow

1. **Gather Context**: Collect error info, logs, reproduction steps
2. **Trace Execution**: Follow code path and identify failure point
3. **RAG Search**: Find similar issues and solutions
4. **Root Cause**: Determine actual cause (not symptom)
5. **Solution Design**: Propose fixes with trade-offs
6. **Test Plan**: Define regression tests
7. **Report**: Comprehensive analysis document

## Integration with Other Skills

- Works with `test-generator` to create regression tests
- Triggers `test-strategy` for comprehensive validation
- Updates RAG knowledge base with new bug patterns
- Can trigger notification hooks for critical bugs

## Notification Triggers

Critical bugs automatically trigger:
- Google Chat alert with analysis summary
- GitHub issue creation
- Email to team lead
- Slack notification (if configured)
