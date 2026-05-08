---
name: test-strategy
description: Analyzes codebase and defines comprehensive testing strategies
trigger:
  - "define test strategy"
  - "test plan"
  - "testing approach"
  - "what should I test"
model: sonnet
priority: high
---

# Test Strategy Skill

## Purpose
Analyzes code, architecture, and requirements to define optimal testing strategies.

## Capabilities

### 1. Test Coverage Analysis
- Identify untested critical paths
- Analyze current coverage gaps
- Suggest priority areas for testing

### 2. Test Type Recommendations
- **Unit Tests**: Pure functions, business logic, utilities
- **Integration Tests**: API endpoints, database operations, service layers
- **E2E Tests**: Critical user journeys, checkout flows, authentication
- **Visual Tests**: UI components, responsive layouts
- **Performance Tests**: API response times, load handling

### 3. Risk Assessment
- Identify high-risk areas (payment, auth, data integrity)
- Suggest test prioritization based on impact
- Define acceptance criteria

### 4. Test Pyramid Balance
```
       /\
      /E2E\       10-20% - Critical flows only
     /------\
    /  INT   \    20-30% - Service integration
   /----------\
  /   UNIT     \  50-70% - Business logic, pure functions
 /--------------\
```

## Workflow

1. **Analyze**: Read code structure, dependencies, existing tests
2. **Identify Gaps**: Find untested areas and critical paths
3. **Prioritize**: Rank by risk and business impact
4. **Plan**: Define test types and scope for each area
5. **Output**: Structured test plan with clear action items

## Example Output

```markdown
## Test Strategy for [Feature/Module]

### Critical Paths (Priority 1)
- [ ] User authentication flow (E2E)
- [ ] Payment processing (Integration + E2E)
- [ ] Data validation (Unit)

### Medium Priority
- [ ] Search functionality (Integration)
- [ ] Profile updates (E2E)

### Coverage Gaps
- `src/utils/payment.ts` - No unit tests
- API endpoint `/api/orders` - Missing integration tests

### Recommended Test Distribution
- 15 Unit tests (estimated)
- 8 Integration tests
- 3 E2E scenarios
```

## Best Practices

- Always consider edge cases and error scenarios
- Test happy path AND failure modes
- Include boundary value analysis
- Consider security testing for sensitive operations
- Plan for both functional and non-functional testing

## Integration

- Works with `test-generator` skill to implement the strategy
- Uses RAG to retrieve similar test patterns from knowledge base
- Triggers coverage analysis hooks after completion
