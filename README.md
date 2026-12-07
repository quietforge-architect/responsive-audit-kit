# Responsive Audit Kit
### A layer-aware responsiveness & design-system knowledge base + audit prompt for frontend agents

Public, client-neutral, stack-agnostic. Built for teams (human or AI agents) who
maintain **multiple sites, clients, and internal projects** and want one shared
standard for responsive quality instead of re-improvising per project.

## The kit

| Path | What it is |
|---|---|
| [`docs/responsiveness-kb.md`](docs/responsiveness-kb.md) | The knowledge base: layer model (tokens → primitives → components → views), copy-pasteable scales, debugging playbook, WCAG-cited thresholds, Definition of Done |
| [`prompts/responsiveness-audit-prompt.md`](prompts/responsiveness-audit-prompt.md) | The full audit prompt: layered audit, prioritized findings (P0/P1/P2), multi-sprint remediation plan |
| [`gates/overflow-sweep.js`](gates/overflow-sweep.js) | Paste-in console sweep that finds every overflowing element |
| [`gates/stylelint-tokens.config.cjs`](gates/stylelint-tokens.config.cjs) | Stylelint config that bans magic numbers outside token files |

## How the pieces fit

1. **Run the audit** — feed `prompts/responsiveness-audit-prompt.md` to an agent per site. It walks every architectural layer and returns a prioritized report + sprint plan.
2. **Check against the KB** — `docs/responsiveness-kb.md` is the reference the audit findings are validated against: thresholds, token scales, the fix-ownership rule.
3. **Gate the fixes** — `gates/` automates the checks that should never depend on someone remembering them.
4. **Verify with the viewport matrix** (KB §7) — widths, zoom, touch, reduced motion. Name the cells you didn't test.

## Quick start

```
git clone https://github.com/quietforge-architect/responsive-audit-kit.git
# hand prompts/responsiveness-audit-prompt.md to your agent for each site
# keep docs/responsiveness-kb.md open as the standard it audits against
```

## Core ideas in 30 seconds

- **Layer model:** `L0 Tokens → L1 Layout primitives → L2 Components → L3 Views`. Most "mobile bugs" are L0/L1 mistakes surfacing at L3 — patching at L3 with media queries guarantees the bug returns elsewhere.
- **Fix-ownership rule:** always fix at the lowest layer that can own the problem.
- **Zero magic numbers:** every visual value resolves to a named token; if it appears twice it must be a token.
- **Content-first breakpoints:** resize until it breaks — that's the breakpoint. Device lists are a test matrix, not a design input.
- **Affordance is a promise:** anything that looks like a button must be one.

## License

MIT — see [LICENSE](LICENSE). Use it, fork it, fold it into your own design system.
