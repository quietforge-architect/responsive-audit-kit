# Gates — how to actually run them

A gate that runs beats a document that's read once. Two gates ship here; both
are dependency-light by design.

## 1. Overflow sweep (`overflow-sweep.js`)

**Manual (fastest):** open the page at 320px width (DevTools device toolbar),
open console, paste the file contents. It auto-runs and reports:
- `PAGE CLEAN` / `PAGE overflows by Npx` (P0) + attributed culprits,
- `CLIPPED` entries (content silently cut off by `overflow-x: hidden`) — a P1
  even when the page doesn't scroll.

**Programmatic:** import in your own harness —
```js
import { overflowSweep } from "./gates/overflow-sweep.js";
const report = overflowSweep();
if (report.pageOverflowPx > 1) process.exitCode = 1;
```

**Rule:** run at 320px first (the reflow floor), then the rest of the matrix.

## 2. Token lint (`stylelint-tokens.config.cjs`)

```bash
npm i -D stylelint
npx stylelint ./src --config gates/stylelint-tokens.config.cjs
```

Semantics baked in (verified against stylelint docs): value regexes match the
ENTIRE declaration value (multi-token shorthands are handled); bare strings are
exact matches; `0`, `auto`, `transparent`, `currentColor`, `z-index: 0/-1` are
legal — they're scale idioms, not magic numbers. Token definition files and
`starter/` are whitelisted via `ignoreFiles`.

## 3. Wiring into CI (copy-adapt)

```yaml
# .github/workflows/design-gates.yml
name: design-gates
on: [pull_request]
jobs:
  token-lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm i -D stylelint
      - run: npx stylelint ./src --config path/to/stylelint-tokens.config.cjs
  # overflow sweep needs a rendered page — wire into your e2e suite:
  #   import overflowSweep() at each matrix viewport and fail on culprits.
```

## 4. Pre-commit (optional)

```yaml
# .pre-commit-config.yaml
repos:
  - repo: local
    hooks:
      - id: stylelint-tokens
        language: system
        entry: npx stylelint ./src --config gates/stylelint-tokens.config.cjs
        files: "\\.css$"
```

## Extending gates
A new gate needs three things: a **threshold** (the number it enforces, from
KB §9), a **runner** (paste snippet minimum, CI wiring ideally), and a
**failure output** an agent can act on (element + value + fix pointer). See the
repo README §Extending.
