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
| [`starter/tokens.css`](starter/tokens.css) | The vocabulary, shipped: spacing/type/radius/shadow/z-scale tokens ready to adopt and rebrand |
| [`gates/overflow-sweep.js`](gates/overflow-sweep.js) | Overflow detector that attributes culprits — page-level P0 logic + clipped-content check |
| [`gates/stylelint-tokens.config.cjs`](gates/stylelint-tokens.config.cjs) | Stylelint config that bans magic numbers outside token files (verified semantics: whole-value regex matching) |
| [`gates/README.md`](gates/README.md) | How to run both gates manually, in CI, and pre-commit |
| [`templates/audit-report-template.md`](templates/audit-report-template.md) | The report shape the audit prompt demands — use it so audits are comparable across sites |
| [`CHANGELOG.md`](CHANGELOG.md) | Version history + the versioning law |

## How the pieces fit

1. **Run the audit** — feed `prompts/responsiveness-audit-prompt.md` to an agent per site. It walks every architectural layer and returns a prioritized report using `templates/audit-report-template.md`.
2. **Check against the KB** — `docs/responsiveness-kb.md` is the reference the audit findings are validated against: thresholds, token scales, the fix-ownership rule.
3. **Adopt the vocabulary** — `starter/tokens.css` is the zero-magic-number foundation; copy per brand, override the brand block, never fork the scales.
4. **Gate the fixes** — `gates/` automates the checks that should never depend on someone remembering them (CI + pre-commit wiring in `gates/README.md`).
5. **Verify with the viewport matrix** (KB §7) — widths, zoom, touch, reduced motion. Name the cells you didn't test.

**Audience per file:** the KB, template, and gates are for *agents doing the work*; this README and the prompt's sprint plan are also for *humans steering it*.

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

## Extending the kit

The kit is a floor, not a ceiling. Extension rules:

1. **Adding a gate** — a new gate needs three things: a **threshold** (the number it enforces, cited to KB §9 or a standard), a **runner** (paste snippet minimum, CI wiring ideally), and a **failure output an agent can act on** (element + value + fix pointer). Document it in `gates/README.md` and verify it RUNS before pushing — a gate that throws is worse than no gate (see CHANGELOG 1.1.0 for why).
2. **Adding a layer or primitive** — extend the KB's layer model only when a pattern recurs across ≥2 sites; single-site needs are L3 comments, not kit doctrine.
3. **Forking for a brand** — copy `starter/tokens.css`, override the brand block, keep the scale structure. Never fork the KB itself per client; disagreements get fixed here so every consumer inherits them.
4. **Versioning law** — semver; MAJOR = doctrine change, MINOR = new layer/gate/template, PATCH = corrections. The KB header version, the latest git tag, and CHANGELOG must agree — a mismatch is a bug. Never push unverified code: syntax-check and pattern-test gates (`node --check` minimum).
5. **Sanitize law** — this repo stays client-neutral. No client names, domains, internal paths, or identifying worked examples. Verify before every push.
