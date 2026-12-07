# Changelog

All notable changes to the Responsive Audit Kit.
Format: Keep a Changelog; semver: MAJOR = doctrine change, MINOR = new
layer/gate/template, PATCH = corrections. The KB header version and the latest
tag must agree — a mismatch is a bug.

## [1.1.0] — 2026-12-07

First adversarial self-audit (completeness, organization, layer awareness,
extensibility) — findings fixed in this release:

### Fixed
- **gates/stylelint-tokens.config.cjs was syntactically broken on load** — the
  usage comment contained `*/` inside a quoted glob, terminating the block
  comment early (caught by `node --check`; never shipped a gate unverified again).
- **Token lint banned legal values** — `padding: 0`, `padding: var(--s) var(--l)`
  (multi-token shorthand), `z-index: 0`, and mixed `0 auto` were false positives;
  value regexes now match the entire declaration value per stylelint semantics,
  and bare strings (exact matches) are used for legal keywords.
- **overflow-sweep.js contradicted the KB's own doctrine** — v1 flagged every
  element whose scrollWidth exceeded the viewport (false positives on
  intentional scrollers and clipped elements). v2 implements the KB predicate:
  P0 = page-level scroll only, with culprit attribution and
  intentional-scroller exclusion, plus a new CLIPPED-content check (silent
  truncation via overflow-x: hidden).

### Added
- `starter/tokens.css` — the vocabulary the KB prescribes, shipped as a file
  (spacing, fluid type, radii, shadows, z-scale, brand block).
- `templates/audit-report-template.md` — the report shape the audit prompt
  demands (layer-segmented, severity-defined, matrix + gate status, sprint DoD).
- `gates/README.md` — runner instructions, CI + pre-commit wiring, and the
  three-part contract for adding new gates.
- This changelog + versioning policy; repo tagged.

## [1.0.0] — 2026-12-07
- Initial public release: layer-aware KB, audit prompt, two gates (as
  aspirational code, unverified — see fixes above).
