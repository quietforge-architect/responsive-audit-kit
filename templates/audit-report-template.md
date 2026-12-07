# {Site / Project} — Responsiveness & Design-System Audit
> Audit date: {YYYY-MM-DD} · Auditor: {agent/person} · Stack: {css framework / build}
> Companion standard: `docs/responsiveness-kb.md` · Prompt used: `prompts/responsiveness-audit-prompt.md`

## 0. Executive summary
{One paragraph: overall risk level, count of findings by severity, the single highest-value action.}

**Findings: P0 ×{_} · P1 ×{_} · P2 ×{_}**

## 1. Findings by architectural layer

### 1.1 L0 — Core/Tokens
| ID | Severity | Category | Evidence (file:line) | Current | Root cause | Recommended replacement |
|---|---|---|---|---|---|---|
| T-01 | P1 | Hardcoded styling | styles.css:42 | `padding: 37px` | no token layer | `var(--space-m)` |
| … | | | | | | |

### 1.2 L1 — Layout primitives
{same table shape, IDs `LP-##`}

### 1.3 L2 — Shared UI components
{same table shape, IDs `C-##`}

### 1.4 L3 — Feature/page views
{same table shape, IDs `V-##`}

## 2. Severity definitions (used above)
- **P0 — Critical/Broken UI:** horizontal page scroll at 320px, clipped content, touch targets < 24px, contrast failures, anything that loses content or blocks a purchase path.
- **P1 — Major UX/brand drift:** inconsistent breakpoints between templates, non-fluid type cliffs, dead affordances, page-private breakpoint inventions.
- **P2 — Maintainability/token debt:** magic numbers outside token files, ad-hoc z-index, one-off shadows/radii.

## 3. Viewport matrix results
| Template | 320 | 375 | 430 | 768 | 1024 | 1280 | 1440 | 1920 | 200% zoom | touch |
|---|---|---|---|---|---|---|---|---|---|---|
| home | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| {…} | | | | | | | | | | |

**Untested cells (named, per "one vantage proves nothing"):** {list cells not run + why}

## 4. Gate status
- [ ] overflow sweep at 320px: {clean / N culprits — attached}
- [ ] token lint (`gates/stylelint-tokens.config.cjs`): {clean / N violations}
- [ ] contrast: {method + result}
- [ ] touch targets: {method + result}
- [ ] console clean (no 404s/errors on any audited template)

## 5. Sprint relay plan

### Sprint 1 — Token foundation & layout primitives {scope}
- [ ] tasks… · **DoD:** KB §10 checklist per fix; token lint green; no new magic numbers

### Sprint 2 — Core components {scope}
- [ ] …

### Sprint 3 — High-traffic views & edge cases {scope}
- [ ] …

## 6. Appendix
- Raw sweep/lint output paths, screenshots per failing cell, and the prompt version used.
