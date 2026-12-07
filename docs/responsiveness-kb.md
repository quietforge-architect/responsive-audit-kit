# Layer-Aware Responsiveness & Design-System KB
### Working reference for agents building and fixing multi-site frontends
v1.1.0 · client-neutral · stack-agnostic · pairs with `prompts/responsiveness-audit-prompt.md`

> **How to use this:** when you get a "it looks broken on mobile" ticket or a
> full design audit, work top-down through the layer model (§1), apply the
> thresholds (§9), verify with the viewport matrix (§7), and don't close the
> ticket until the Definition of Done (§10) passes. When fixing, always fix at
> the **lowest layer that owns the problem** (§1.2) — that's the whole trick.

---

## 1. The layer model

```
L0  Tokens        — colors, spacing, type, radii, shadows, z-index (the vocabulary)
L1  Primitives    — layout patterns that compose (stack, grid, cluster, sidebar…)
L2  Components    — buttons, cards, forms, nav (made of tokens + primitives)
L3  Views         — page templates and one-off sections (made of components)
```

### 1.1 Why layers matter
Most "responsiveness bugs" are L0/L1 mistakes surfacing at L3. A hardcoded
`padding: 37px` (L0 violation) breaks a card (L2) which breaks a landing page
(L3) at one viewport. If you patch it at L3 with a media query, you've added a
fourth place the value lives — the bug WILL come back somewhere else.

### 1.2 The fix-ownership rule
A problem is fixed at the **lowest layer that can own it**:
- wrong spacing/color/radius everywhere → L0 token
- layout breaks in many contexts → L1 primitive
- one component misbehaves in every view → L2 component
- one page, one context, genuinely one-off → L3 (with a comment saying why it's one-off)

### 1.3 The violation taxonomy (what you're hunting)
| Class | Signal | Typical root |
|---|---|---|
| Fixed dimensions | `width: 980px`, `min-width: 1200px` on content | designed on one screen, shipped to all |
| Missing/inconsistent breakpoints | 3 of 7 pages have a tablet layout | breakpoints invented per-page |
| Overflow | horizontal scrollbar at 320–430px | fixed widths, min-width on flex children, long unbroken strings |
| Non-fluid type/space | 16px headings on desktop, 15.5px on mobile (or the reverse cliff) | per-breakpoint overrides instead of fluid values |
| Touch failures | tiny tap targets, hover-only menus | desktop-only interaction model |
| Magic numbers | `margin: 13px`, `z-index: 9999`, `border-radius: 7px` | no token layer exists |
| Rigid containers | grids that don't collapse, sidebars that don't stack | `grid-template-columns` without `auto-fit`/`minmax` |

---

## 2. L0 — Tokens

**The rule: zero magic numbers.** Every visual decision resolves to a named token. If a value appears twice, it must be a token; if it appears once and isn't on the scale, it's a bug, not a choice. (One carve-out, encoded in the token lint: **0 is not a magic number** — zero is a scale value. Nor are `auto`, `transparent`, or `currentColor`.)

### 2.1 Spacing scale (4/8pt base)
```
--space-3xs: 4px   --space-2xs: 8px   --space-xs: 12px   --space-s: 16px
--space-m: 24px    --space-l: 32px    --space-xl: 48px   --space-2xl: 64px
```
Fluid variant for section rhythm (scales with viewport, clamped):
`--space-fluid: clamp(1.5rem, 4vw + 0.5rem, 4rem)`

### 2.2 Type scale (fluid, one formula, all sizes)
```
--text--2: clamp(0.78rem, 0.75rem + 0.15vw, 0.85rem)   /* small print */
--text--1: clamp(0.89rem, 0.85rem + 0.2vw, 0.95rem)
--text-0:  clamp(1rem, 0.95rem + 0.25vw, 1.125rem)     /* body */
--text-1:  clamp(1.19rem, 1.1rem + 0.45vw, 1.35rem)
--text-2:  clamp(1.42rem, 1.3rem + 0.6vw, 1.7rem)
--text-3:  clamp(1.7rem, 1.5rem + 1vw, 2.25rem)        /* h2 */
--text-4:  clamp(2.04rem, 1.7rem + 1.7vw, 3rem)        /* h1 */
```
Rule: font-size is **never** set outside the scale — not inline, not per-breakpoint.

### 2.3 The other token families
- **Color:** semantic names (`--color-bg`, `--color-text`, `--color-accent`, `--color-danger`), never raw hex in components. Contrast pairs pre-cleared (§9.4).
- **Radius:** `--radius-s/m/l/pill` (e.g. 4/8/16/999px).
- **Shadow:** 2–3 elevation levels, no ad-hoc shadows.
- **Z-index:** named scale with headroom (`--z-dropdown: 100`, `--z-modal: 200`, `--z-toast: 300`). `z-index: 9999` is a confession that the scale doesn't exist.
- **Format:** keep tokens in one file (CSS custom properties are fine; W3C DTCG JSON if tokens must cross tools/brands). Multi-site shops: brand tokens extend a shared core — one core, N brand overrides, never N independent scales. The layer model is stack-agnostic even where the syntax isn't: Tailwind users express the same scales in theme config (`@theme`), Sass users map 1:1 to variables — don't let tooling vocabulary disguise a missing token layer.

### 2.4 Instant audit check
`grep -rnE "(padding|margin|gap|font-size|border-radius|z-index):[^;]*[0-9]{2,}" --include="*.css"` — every hit is either a token definition or a violation. Nothing in between.

---

## 3. L1 — Layout primitives

Learn one small set of patterns that cover ~95% of layouts (the "Every Layout" set — public domain knowledge, widely documented):

| Primitive | Solves |
|---|---|
| **Stack** | vertical rhythm — children separated by a space token, `>* + *` margin-top |
| **Cluster** | wrapping row of small items (tags, buttons, chips) — `flex-wrap` + `gap` |
| **Grid** | auto-responsive columns WITHOUT media queries: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` |
| **Sidebar** | content + aside that stacks when narrow — container/media query at a content-owned threshold |
| **Switcher** | N-across → fewer-across → stacked, by count not viewport |
| **Center** | horizontal centering with max-width gutter: `margin-inline: auto; max-width: 60ch` (text) |
| **Cover** | hero: center vertically between header/footer, grows to fill |
| **Frame** | enforce aspect-ratio on media: `aspect-ratio: 16/9` + `object-fit: cover` |
| **Reel** | horizontal overflow scroller with scroll snap |

**The media-query decision rule:** use a **container query** when the component's ideal layout depends on the *space it's in* (a card in a sidebar vs a card in a main column); use a **media query** only when layout depends on the *viewport itself* (global nav, page shells). Container queries are baseline-supported in all evergreen browsers since 2023 — default to them for components.

**Logical properties always:** `margin-inline`, `padding-block`, `inset-inline-start` — free RTL-readiness, no cost.

**Intrinsic sizing:** prefer content-driven widths (`min-content`/`max-content`/`fit-content`, `ch` units for text) over fixed px. Fixed widths are the #1 source of L3 overflow.

---

## 4. L2 — Components

- **Touch targets (WCAG 2.5.8 / 2.5.5):** minimum pointer target **24×24px** (AA), ideally **44×44px** (AAA/mobile best practice). Applies to icons, close buttons, checkboxes, pagination dots. A visually-small link is fine if its padding extends the hit area.
- **Buttons/links:** one component, size variants from tokens (`--size-s/m/l`), never page-local restyles. A callout that "looks like a button" must BE a button (see §11.1) — affordance is a contract.
- **Forms:** inputs ≥ 16px font-size (kills iOS auto-zoom), labels always visible (placeholder ≠ label), error states from tokens.
- **Images:** every content image gets `width`+`height` attrs (CLS=0), `aspect-ratio` for crops, `srcset`/`sizes` for resolution, `loading="lazy"` below the fold only.
- **Nav:** hover-only menus are a mobile bug by definition; always pair with tap/click + keyboard focus support.

---

## 5. L3 — Views

- Every page template gets its own breakpoint audit — never assume components' responsiveness composes into a responsive page (spacing accumulation and stacking order are where it breaks).
- **Overflow hunting:** on every view, check `document.documentElement.scrollWidth <= window.innerWidth` at 320px. Any horizontal scroll at 320px is a P0 unless the section is intentionally a reel/scroller. (Severity vocabulary P0/P1/P2 is defined in the audit prompt and encoded per-finding in `templates/audit-report-template.md`.)
- **Common L3 failure modes:** fixed-height heroes clipping text at large font scales; `100vw` anywhere (includes the scrollbar — use `100%`); full-bleed sections inside centered containers; sticky footers over content on short viewports; long unbroken strings (URLs, emails) blowing out cells — `overflow-wrap: anywhere` on user-content containers.
- Dead/placeholder affordances (a callout styled like a button that does nothing) are L3 trust bugs: on any commercial site they read as "unproofed" — ticket them with copy fixes, not just CSS.

---

## 6. Breakpoint strategy

1. **Content-first, not device-first.** Resize until the layout breaks — that's the breakpoint. Device lists (375, 768, 1024…) are a test matrix, not a design input.
2. Keep the global set small (3–5 named breakpoints max) and drive 80% of adaptivity through fluid tokens + auto-grids, which need none.
3. One breakpoint system per brand — defined at L0/L1, consumed everywhere. Pages inventing private breakpoints is taxonomy drift (flag in audit as P1).
4. `prefers-reduced-motion` and `prefers-color-scheme` are breakpoints too — treat them as first-class.

---

## 7. The test matrix (run per release, per template)

| Axis | Cells |
|---|---|
| Widths | 320 (reflow floor) · 375 · 430 · 768 · 1024 · 1280 · 1440 · 1920 |
| Input | touch (emulated) · mouse/keyboard |
| Zoom | 200% and 400% browser zoom on 1280px (WCAG 1.4.4/1.4.10 — text must not clip, no 2-dimensional scroll) |
| Motion | `prefers-reduced-motion: reduce` on and off |
| Orientation | portrait + landscape at 768×1024-class devices |

Rule: **one vantage proves nothing** — a template that passes only at 1440 desktop is untested. Name the cells you did NOT run in the ticket; untested cells are part of the report, not shame.

**Fast overflow sweep (also packaged as `gates/overflow-sweep.js`):**
```js
document.querySelectorAll('*').forEach(el => {
  if (el.scrollWidth > document.documentElement.clientWidth + 1)
    console.warn('OVERFLOW', el, getComputedStyle(el).width, el);
});
```

---

## 8. Debugging toolkit (the classic offenders)

| Symptom | Usual suspect | Fix |
|---|---|---|
| Flex child refuses to shrink, blows out row | missing `min-width: 0` (default `auto`) | set `min-width: 0` on the flex child that holds content |
| Grid column overflows | `minmax(16rem, 1fr)` without `min()` guard | `minmax(min(100%, 16rem), 1fr)` |
| Horizontal scrollbar, no visible culprit | `100vw` / negative margins / `box-shadow` on full-bleed | sweep with §7 snippet; replace `100vw`→`100%` |
| Text overlaps or clips at large font | fixed heights + `overflow: hidden` | height→`min-height`, or aspect-ratio containers |
| Element under sticky header when anchor-jumping | no scroll margin | `scroll-margin-top: <header-height>` |
| iOS input auto-zoom | input font-size < 16px | 16px minimum |
| Layout shifts on load | images without dimensions / late fonts | width+height attrs, `font-display: swap`, preload the one critical font |

---

## 9. Thresholds & gates (the numbers to enforce)

| Check | Threshold | Source |
|---|---|---|
| Reflow floor | no horizontal page scroll at 320px CSS px | WCAG 1.4.10 |
| Text resize | 200% zoom: no loss of content/function | WCAG 1.4.4 |
| Touch target | ≥ 24×24 CSS px (AA); 44×44 recommended | WCAG 2.5.8 / 2.5.5 |
| Contrast | 4.5:1 body text, 3:1 large text/UI, 3:1 non-text essentials | WCAG 1.4.3 / 1.4.11 |
| Tap spacing | ≥ 8px between adjacent targets (practical) | mobile UX |
| Body text width | 45–75ch | readability |
| CLS | < 0.1 | Core Web Vitals |
| Magic numbers | 0 outside token files | design-system law |
| Breakpoints defined | 100% from the shared system; 0 page-private | design-system law |

Automate the gate-able ones (overflow sweep, contrast, token lint via
Stylelint `declaration-property-value-allowed-list`, target-size via axe) — a
gate that runs beats a document that's read once.

---

## 10. Definition of Done (per fix, per sprint)

A responsiveness/design fix is DONE when:
1. Fixed at the owning layer (§1.2) — no L3 media-query band-aids over L0 violations;
2. The full viewport matrix cell for the reported width passes (§7) + the two neighbors;
3. Overflow sweep at 320px is clean sitewide (not just the fixed page);
4. No new magic numbers introduced; token lint passes;
5. Touch targets + contrast checks pass on the changed components;
6. The regression is encoded: if it was a bug, it becomes a test/gate case.

---

## 11. Worked examples (patterns from real audits)

1. **Dead-affordance callout** — a "peek inside"-style callout styled like a button with
   no handler. L2/L3 trust bug, not a CSS bug: make it work (open a modal) or restyle as
   text. *Rule: visual affordance is a promise.*
2. **CTA duplication** — the same "start free" block repeated many times on one page,
   all pointing at the same external link. Not responsiveness, but same audit class (L3
   composition): one clearly-labeled CTA; repetition reads as spam and dilutes the click.
3. **The console error that wasn't a layout bug** — a platform analytics script 404ing on
   every page. Audit lesson: console errors are part of the design audit; a clean console
   is a quality gate. Classify environment noise (client-side tracker blocking) before
   reporting it as a defect.
4. **The missing heading** — a directory-style page with no `<h1>` (and another with
   three). Heading hierarchy is an L3 audit item that also feeds SEO and accessibility;
   exactly one `<h1>` per page is the sane default.

---

## 12. Companion documents & cadence

- **`prompts/responsiveness-audit-prompt.md`** — the full audit *prompt*: layered audit, prioritized findings (P0 broken / P1 brand drift / P2 token debt), multi-sprint remediation plan. Feed it to an agent per site; use this KB as the reference it checks against.
- **`gates/`** — the automatable checks from §9.
- **Cadence for a multi-site shop:** audit each site quarterly or before any paid-traffic campaign, whichever first; fix at owning layer; re-run the matrix after each sprint. A working rhythm: full audit → light follow-up pass → walk-and-verify, then repeat quarterly.
