# Bug Patterns - RAG Knowledge Base

Bug patterns identified in TEA analyses.

## 📋 Purpose

Document **recurring bug patterns** to:
- 🔍 Identify similar bugs in new sites
- 📚 Learn from history
- ⚡ Accelerate debugging
- 🎯 Create preventive tests

## 📝 File Structure

**Format**: `[category]-[bug-pattern-name].md`

**Example**:
```markdown
# Bug Pattern: Hard-coded Environment URLs

## Category
Configuration / Environment

## Severity
Medium

## Description
Tests use hard-coded URLs instead of environment variables, causing failures when running against different environments (dev/staging/prod).

## How to Identify
- Look for: `const URL = 'https://example.com'`
- Missing: `process.env.BASE_URL`

## Impact
- Tests fail in non-production environments
- Manual URL changes required
- Maintenance overhead

## Solution
```javascript
// Bad
const HOME_URL = 'https://www.objectedge.com/';

// Good
const HOME_URL = process.env.BASE_URL || 'https://www.objectedge.com/';
```

## Prevention
- Use configuration files
- Environment variable validation in CI
- Test against multiple environments

## Found In
- Object Edge Homepage (2026-05-07)
- [Other sites where this pattern was found]

## Frequency
Medium (found in 1/1 analyses so far)
```

## 🎯 How to Use

### When Finding Recurring Bug
1. Create file in `bug-patterns/`
2. Document pattern using template
3. Link to TEA analyses where it was found
4. Update frequency as more instances are found

### When Analyzing New Site
1. Search for similar patterns
2. Check if bug exists
3. Add reference if found

---

## 📊 Cataloged Patterns

*Under construction - add patterns as you identify recurring bugs*

---

**End of README**
