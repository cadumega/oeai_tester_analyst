# 📚 OEQA01 Documentation Index

Central documentation hub for OEQA01 - QA Framework with BMAD Method.

---

## 🚀 Quick Start

**New to the project?** Start here:
1. [GETTING_STARTED.md](GETTING_STARTED.md) - Initial setup and first steps
2. [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Commands and quick reference

---

## 📖 Main Documentation

### BMAD Method
- **[BMAD_IMPLEMENTATION_PLAN.md](BMAD_IMPLEMENTATION_PLAN.md)** ⭐
  - Complete BMAD methodology (Build More Architect Dreams)
  - Analyst (BAN) + TEA (Test Architect) integrated
  - Workflows, practical examples
  - Implementation roadmap

### Integrations
- **[google-chat-setup.md](google-chat-setup.md)**
  - Google Chat webhook configuration
  - Automatic notifications via hooks

---

## 🎯 BMAD Skills

Located in `.claude/skills/`:

### Main Skills
1. **bmad-analyst-tea.md** ⭐⭐ (Recommended)
   - Integrated analysis: Business (Analyst) + Technical (TEA)
   - Use for: Complete site analysis, bug hunting
   - Triggers: `load analyst-tea`, `bmad analyze`, `analyze site`

2. **bmad-tea.md** ⭐
   - Technical analysis only (TEA)
   - Use for: Quick quality scoring, quality gate decisions
   - Triggers: `load tea`, `quality gate`, `assess risk`

### Auxiliary Skills
3. **test-strategy.md**
   - High-level test strategy

4. **test-generator.md**
   - Automatic test generation

5. **bug-analyzer.md**
   - Root-cause bug analysis

6. **playwright-automation.md**
   - E2E automation with Playwright

---

## 🧠 RAG Knowledge Base

Located in `rag/knowledge-base/`:

### Active Structure

```
rag/knowledge-base/
├── INDEX.md                    # RAG navigation
│
├── tea-analyses/               # TEA/Analyst-TEA analyses
│   ├── README.md              # How to use
│   ├── TEMPLATE.md            # Analysis template
│   └── objectedge/
│       └── homepage-comprehensive-2026-05-07.md
│
├── bug-patterns/              # Recurring bug patterns
│   └── README.md
│
└── quality-benchmarks/        # Quality benchmarks
    └── README.md
```

**Direct Links**:
- [RAG Index](../rag/knowledge-base/INDEX.md)
- [TEA Analyses](../rag/knowledge-base/tea-analyses/README.md)
- [Bug Patterns](../rag/knowledge-base/bug-patterns/README.md)
- [Quality Benchmarks](../rag/knowledge-base/quality-benchmarks/README.md)

### Archived (Future)
`rag/archive/` - Features for future use:
- embeddings/ (vector search)
- retrieval/ (hybrid search)
- test-patterns/ (unit/integration patterns)

---

## 🔄 Workflows

### Site Analysis (Analyst-TEA)
```bash
1. Invoke: "Load analyst-tea and analyze www.example.com"
2. Receive: Business context + Technical assessment
3. Save: rag/knowledge-base/tea-analyses/[site]/[date].md
4. Consult: RAG before next similar analysis
```

### Quality Gate (TEA)
```bash
1. Invoke: "Load TEA and make quality gate decision"
2. Receive: PASS/CONCERNS/FAIL/WAIVED
3. Deploy: If PASS
4. Fix: If FAIL
```

### Bug Hunting
```bash
1. Consult: rag/knowledge-base/bug-patterns/
2. Invoke: "BMAD analyze [site] and find bugs"
3. Compare: With historical patterns
4. Save: New patterns found
```

---

## 🎯 Next Steps

### Phase 1: CI/CD (This week)
- [ ] GitHub Actions workflow
- [ ] Automatic TEA quality gate
- [ ] GitHub Pages dashboard

### Phase 2: Analysis (Next 2 weeks)
- [ ] Analyze 5-7 sites
- [ ] Document bug patterns
- [ ] Establish benchmarks

### Phase 3: Automation (Month 2)
- [ ] Automatic test generator
- [ ] Google Chat hooks
- [ ] Visual regression
- [ ] Performance monitoring

**See details**: [BMAD_IMPLEMENTATION_PLAN.md](BMAD_IMPLEMENTATION_PLAN.md)

---

## 📊 Current Status

### ✅ Implemented
- TEA skill (risk assessment + quality scoring)
- Analyst-TEA skill (integrated)
- Structured RAG knowledge base
- Multi-agent (Claude Code + Codex)
- Object Edge example (7.8/10)

### 🔄 In Progress
- Analyzing more sites
- Bug patterns cataloging

### ⏳ Planned
- GitHub Actions CI/CD
- GitHub Pages dashboard
- Google Chat hooks
- Automatic test generator

---

## 🔗 Useful Links

### External Documentation
- [BMAD Official Docs](https://docs.bmad-method.org/)
- [BMAD GitHub](https://github.com/bmad-code-org/BMAD-METHOD)
- [TEA Documentation](https://bmad-code-org.github.io/bmad-method-test-architecture-enterprise/)
- [Playwright Docs](https://playwright.dev/)

### Project
- [Main README](../README.md)
- [CLAUDE.md](../CLAUDE.md) - Context for Claude Code
- [PROJECT_OVERVIEW.md](../PROJECT_OVERVIEW.md)

---

## 🆘 Help

### How to use skills?
See [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

### How does RAG work?
See [rag/knowledge-base/INDEX.md](../rag/knowledge-base/INDEX.md)

### How does BMAD work?
See [BMAD_IMPLEMENTATION_PLAN.md](BMAD_IMPLEMENTATION_PLAN.md)

### How to configure Google Chat?
See [google-chat-setup.md](google-chat-setup.md)

---

**Last updated**: 2026-05-07
