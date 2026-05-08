# TEA Analyses - RAG Knowledge Base

This directory stores **TEA analyses** (Test Architect Enterprise) of tested components and sites.

## 📁 Structure

```
tea-analyses/
├── TEMPLATE.md                    # Template for new analyses
├── README.md                      # This file
├── objectedge/                    # Object Edge site analyses
│   └── homepage-comprehensive-2026-05-07.md
└── [other-sites]/                 # Analyses of other sites
    └── [component-YYYY-MM-DD].md
```

## 🎯 Purpose

This knowledge base serves to:

1. **📚 Store history** - Keep record of all TEA analyses
2. **🔍 Search for bugs** - Consult previous analyses when investigating similar sites
3. **📊 Benchmarking** - Compare quality between components/sites
4. **🎓 Learning** - Identify bug patterns and best practices
5. **📈 Evolution** - Track quality improvement over time

## 🔄 Usage Workflow

### 1. Request TEA Analysis

**In Claude Code chat**:
```
"Load TEA and analyze the [component name] tests for [site]"
```

Or:
```
"TEA, assess risk and quality for the contact form on example.com"
```

### 2. TEA Performs Analysis

TEA will:
- ✅ Assess risk (5 factors → P0/P1/P2/P3)
- ✅ Score quality (5 dimensions, 0-10)
- ✅ Provide recommendations
- ✅ Make quality gate decision

### 3. Save Analysis to RAG

**After analysis**, you can ask:
```
"Save this TEA analysis to the RAG knowledge base"
```

Or manually:
```bash
# Create new file
cp rag/knowledge-base/tea-analyses/TEMPLATE.md \
   rag/knowledge-base/tea-analyses/[site]/[component-YYYY-MM-DD].md

# Edit with TEA analysis
```

### 4. Consult Previous Analyses

**When analyzing similar site**:
```
"Check the RAG knowledge base for similar TEA analyses"
```

Or manually:
```bash
# Search homepage analyses
grep -r "Homepage" rag/knowledge-base/tea-analyses/

# Search by specific score
grep -r "Overall Quality: 8" rag/knowledge-base/tea-analyses/
```

## 📝 Naming Convention

**Format**: `[component]-[YYYY-MM-DD].md`

**Examples**:
- `homepage-comprehensive-2026-05-07.md`
- `contact-form-validation-2026-05-15.md`
- `checkout-flow-2026-06-01.md`

**Organization by site**:
```
objectedge/
├── homepage-comprehensive-2026-05-07.md
├── services-page-2026-05-10.md
└── contact-form-2026-05-12.md

example-site/
├── landing-page-2026-05-08.md
└── signup-flow-2026-05-09.md
```

## 🔍 How to Search for Bugs on New Sites

### Scenario: Analyzing a new e-commerce

**Step 1**: Search for similar analyses
```bash
# Search checkout/cart analyses
grep -r "checkout\|cart\|payment" rag/knowledge-base/tea-analyses/
```

**Step 2**: Review common bugs
```
"Show me common bugs found in e-commerce checkout flows from TEA analyses"
```

**Step 3**: Apply patterns
- Check same weaknesses
- Test same edge cases
- Validate same critical user journeys

### Scenario: Improving existing tests

**Step 1**: Compare scores
```
"Compare my current test quality score with similar components in RAG"
```

**Step 2**: Identify gaps
```
"What test coverage gaps were found in similar homepage analyses?"
```

**Step 3**: Implement improvements
- Apply recommendations from previous analyses
- Avoid errors already identified
- Reuse patterns that worked

## 📊 Metrics and Benchmarks

### Reference Scores

Based on stored analyses, you can establish:

**Quality Score Targets**:
- **P0 (Critical)**: Minimum 8.0/10
- **P1 (Important)**: Minimum 7.0/10
- **P2 (Monitor)**: Minimum 6.0/10
- **P3 (Low)**: Minimum 5.0/10

**Dimension Benchmarks** (based on Object Edge Homepage analysis):
- Coverage: 7/10 (good, but can improve edge cases)
- Reliability: 8/10 (target for P0)
- Maintainability: 8/10 (target for reuse)
- Performance: 9/10 (excellent)
- Clarity: 7/10 (adequate, can improve docs)

## 🎓 Lessons Learned Database

### Success Patterns

**From Object Edge Homepage** (2026-05-07):
1. ✅ **Semantic selectors** (`getByRole`) = high resilience
2. ✅ **Helper functions** = less duplication
3. ✅ **Visual regression** = catch UI changes
4. ✅ **beforeEach setup** = consistency

### Patterns to Avoid

**From Object Edge Homepage** (2026-05-07):
1. ❌ **Hard-coded URLs** = multi-environment problems
2. ❌ **Embedded test data** = difficult maintenance
3. ❌ **No console error check** = silent bugs

### Recurring Recommendations

If you see the same recommendations in multiple analyses:
- **Fixtures** - Always recommended
- **Page Object Model** - Always recommended for E2E
- **Environment config** - Always recommended
- **Console error checking** - Always recommended

→ **Create patterns/templates** with these practices embedded

## 🚀 Tool Evolution

### Phase 1: Manual (Now)
- TEA analyzes when you ask
- You save analysis manually to RAG
- You consult RAG manually

### Phase 2: Semi-automatic (Future)
- TEA analyzes and auto-saves to RAG
- Automatic search for similar analyses before testing
- Alerts when quality score drops

### Phase 3: Fully Integrated (Future)
- TEA runs in CI/CD automatically
- RAG feeds recommendations automatically
- Quality trends dashboard
- Machine learning of bug patterns

## 📋 Usage Checklist

When doing new TEA analysis:

- [ ] Invoke TEA with trigger phrase
- [ ] Review complete analysis
- [ ] Copy template or create new file
- [ ] Save analysis in correct directory (`[site]/[component]-[date].md`)
- [ ] Add to analyses list
- [ ] Mark bugs found (if any)
- [ ] Update benchmarks if necessary
- [ ] Consult similar analyses before next test

## 💡 Tips

1. **Be consistent** - Always use the template
2. **Date stamping** - Always include date in filename
3. **Context matters** - Document analysis context (PR, pre-release, routine check)
4. **Track improvements** - Re-analyze after implementing recommendations
5. **Share patterns** - If you find recurring bug, document in `bug-patterns/`

## 🔗 Integration with Other Systems

### With Hooks
```json
{
  "event": "after-test-generation",
  "command": "claude --skill bmad-tea 'Analyze new tests and save to RAG'",
  "blocking": false
}
```

### With CI/CD
```yaml
- name: TEA Quality Analysis
  run: |
    claude --skill bmad-tea "Analyze all tests" > tea-report.md
    cp tea-report.md rag/knowledge-base/tea-analyses/ci/build-${{ github.run_number }}.md
```

### With Google Chat
Notify when quality score drops:
```javascript
if (currentScore < previousScore) {
  sendGoogleChat({
    message: `⚠️ Quality score dropped from ${previousScore} to ${currentScore}`,
    link: `Link to TEA analysis in RAG`
  });
}
```

---

## 📚 Existing Files

### Object Edge
- **Homepage Comprehensive** (2026-05-07)
  - Score: 7.8/10
  - Priority: P0
  - Decision: PASS with CONCERNS
  - File: `objectedge/homepage-comprehensive-2026-05-07.md`

---

**Happy Testing!** 🚀

Use TEA + RAG to continuously evolve your test quality.
