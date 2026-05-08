# RAG Knowledge Base - OEQA01

Memory system for TEA analyses, bug patterns, and quality benchmarks.

---

## 📋 What It Is

**RAG** = Retrieval-Augmented Generation

**Accumulated knowledge** system that stores:
- TEA/Analyst-TEA site analyses
- Recurring bug patterns
- Quality benchmarks
- Lessons learned

**Benefit**: Framework learns from history and becomes smarter.

---

## 📁 Current Structure

```
rag/
├── README.md                      # This file
│
├── knowledge-base/                # ⭐ ACTIVE KNOWLEDGE BASE
│   ├── INDEX.md                  # Central navigation
│   │
│   ├── tea-analyses/             # TEA/Analyst-TEA analyses
│   │   ├── README.md             # How to use
│   │   ├── TEMPLATE.md           # Analysis template
│   │   └── objectedge/
│   │       └── homepage-comprehensive-2026-05-07.md
│   │
│   ├── bug-patterns/             # Recurring bug patterns
│   │   └── README.md
│   │
│   └── quality-benchmarks/       # Quality benchmarks
│       └── README.md
│
└── archive/                      # 📦 FOR FUTURE USE
    ├── embeddings/               # Vector search (future)
    ├── retrieval/                # Hybrid search (future)
    └── test-patterns/            # Unit/Integration patterns (future)
```

---

## 🎯 How to Use

### 1. Save TEA Analysis

After analysis with TEA or Analyst-TEA:

```bash
# Copy template
cp rag/knowledge-base/tea-analyses/TEMPLATE.md \
   rag/knowledge-base/tea-analyses/[site]/[component]-[YYYY-MM-DD].md

# Fill with analysis
# Commit to git
```

**Or ask**:
```
"Save this TEA analysis to RAG knowledge base"
```

---

### 2. Consult Before Analyzing

Before analyzing new site:

```
"Check RAG knowledge base for similar site analyses"
```

**Benefit**: See bugs already found, apply recommendations that worked.

---

### 3. Search Bug Patterns

When analyzing site:

```bash
# Search e-commerce patterns
grep -r "e-commerce\|checkout\|cart" rag/knowledge-base/tea-analyses/

# Search by score
grep -r "Overall Quality: 8" rag/knowledge-base/
```

---

### 4. Compare Quality Scores

```
"Compare my quality score with similar components in RAG"
```

---

## 📊 Current Status

### Stored Analyses
- **Total**: 1 analysis
- **Sites**: Object Edge
- **Components**: Homepage (7.8/10)

### Bug Patterns
- **Total**: 0 (waiting for recurring patterns)
- **Criteria**: Must appear in 2+ sites

### Benchmarks
- **Baseline**: 7.8/10 (Object Edge Homepage - P0)
- **Coverage**: 7/10
- **Reliability**: 8/10
- **Maintainability**: 8/10
- **Performance**: 9/10
- **Clarity**: 7/10

---

## 🔄 Complete Workflow

```
1. Analyze Site
   "Load analyst-tea and analyze www.example.com"

2. Receive Analysis
   - Business context
   - Technical risk
   - Quality scores
   - Recommendations

3. Save to RAG
   - Create file in tea-analyses/[site]/
   - Use TEMPLATE.md
   - Include all details

4. Next Analysis
   - Consult RAG first
   - See similar patterns
   - Apply lessons learned
   - Avoid known bugs

5. Identify Patterns
   - If same bug appears 2x → create in bug-patterns/
   - If useful pattern → add to template
```

---

## 💡 Benefits

### 1. Continuous Learning
- ✅ Each analysis feeds knowledge
- ✅ Recurring bugs are documented
- ✅ Framework gets smarter

### 2. Efficiency
- ✅ Don't reinvent the wheel
- ✅ Apply solutions that already worked
- ✅ Avoid known errors

### 3. Consistency
- ✅ Established patterns
- ✅ Comparable quality
- ✅ Standardized metrics

### 4. Token Efficiency
- ✅ Condensed analyses in RAG
- ✅ Only loads relevant context
- ✅ ~30-50% savings vs analysis from scratch

---

## 📈 RAG Evolution

### Current Phase (1-5 analyses)
- ✅ Structure created
- ✅ Templates ready
- ⏳ Accumulating analyses

**Focus**: Save every TEA analysis

### Phase 2 (5-15 analyses)
- 🔄 Identify first bug pattern
- 🔄 Establish benchmarks by site type
- 🔄 Start consulting RAG before analyses

**Focus**: Identify patterns

### Phase 3 (15-30 analyses)
- 🔮 Well-documented bug patterns
- 🔮 Established benchmarks
- 🔮 RAG as QA "second brain"

**Focus**: Use RAG proactively

### Phase 4 (30+ analyses)
- 🔮 Auto-detection of patterns
- 🔮 Predictive quality scoring
- 🔮 Machine learning for bugs

**Focus**: Predictive intelligence

---

## 🎓 Lessons Learned (Example)

### From Object Edge Homepage (2026-05-07)

**Patterns that worked**:
- ✅ Semantic selectors (`getByRole`)
- ✅ Helper functions (DRY)
- ✅ Visual regression
- ✅ beforeEach setup

**Patterns to avoid**:
- ❌ Hard-coded URLs
- ❌ Embedded test data
- ❌ No console error check

**Recurring recommendations**:
- Fixtures (always)
- Page Object Model (always for E2E)
- Environment config (always)

→ **Create templates with these practices embedded**

---

## 🔗 Useful Links

- [RAG Index](knowledge-base/INDEX.md)
- [TEA Analyses README](knowledge-base/tea-analyses/README.md)
- [Bug Patterns README](knowledge-base/bug-patterns/README.md)
- [Quality Benchmarks README](knowledge-base/quality-benchmarks/README.md)
- [Analysis Template](knowledge-base/tea-analyses/TEMPLATE.md)

---

## 🚀 Next Steps

### This Week
- [ ] Analyze 3-5 sites (Chapéu de Viagem + others)
- [ ] Save all analyses to RAG
- [ ] Identify first recurring bug pattern

### Next Weeks
- [ ] 10+ accumulated analyses
- [ ] 3-5 documented bug patterns
- [ ] Benchmarks by site category

### Month 2-3
- [ ] 20-30 analyses
- [ ] Auto-detection of patterns
- [ ] Dashboard with RAG insights

---

## 📦 Archive (Future)

Folders in `rag/archive/` are for future use:

- **embeddings/** - Vector search when we have many analyses
- **retrieval/** - Hybrid search (semantic + keyword)
- **test-patterns/** - Unit/Integration patterns (not focus now)

**When to use**: When we have 30+ analyses and manual search becomes difficult.

---

**Last Update**: 2026-05-07
**Total Analyses**: 1
**Next Review**: When reaching 5 analyses
