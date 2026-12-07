### Role & Objective
Act as a Principal Frontend Architect and Design Systems Lead. Conduct an exhaustive audit of the codebase to identify every responsiveness, layout, and design-system violation across all architectural layers. Deliver a prioritized audit report followed by a phased sprint remediation plan.

### Scope & Audit Requirements
Inspect every layer of the stack (e.g., global stylesheets, component libraries, layout primitives, page templates, and utility/JS-driven styles). You must:
1. **Audit Responsiveness & Layout:** Flag fixed dimensions, missing or inconsistent breakpoints, viewport overflow issues, non-fluid typography/spacing, broken touch targets, and rigid grid/flex behaviors across mobile, tablet, and desktop viewports.
2. **Audit Design System & Token Compliance:** Be strictly vigilant in identifying **every instance** of improvised, inline, hardcoded, or single-use styling (e.g., magic numbers for colors, spacing, z-index, typography, radii, or shadows) that should be replaced by global design tokens or consciously scoped component overrides.
3. **Document Concrete Evidence:** For every violation, provide the exact file path, line number(s), current offending snippet, root cause, and recommended token/pattern replacement.

### Deliverable 1: Segmented & Prioritized Audit Report
Produce it using the companion template (`templates/audit-report-template.md`) so audits are comparable across sites and sprints. Organize the findings strictly using the following hierarchy:
1. **By Architectural Layer** (e.g., Core/Tokens, Layout Primitives, Shared UI Components, Feature/Page Views)
2. **By Violation Category within each Layer** (e.g., Hardcoded/Inline Styling, Breakpoint & Viewport Failures, Fluidity & Scaling, Touch & Accessibility)
3. **Prioritized by Severity within each Category** (`P0: Critical/Broken UI`, `P1: Major UX/Brand Drift`, `P2: Maintainability/Token Debt`)

### Deliverable 2: Cohesive Sprint Relay Plan
Provide a sequenced, multi-sprint remediation roadmap to modernize the UX across all screen sizes while enforcing strict brand consistency across all user-facing surfaces:
* **Sprint Breakdown:** Group tasks logically (e.g., Sprint 1: Token Foundation & Layout Primitives; Sprint 2: Core Components; Sprint 3: High-Traffic Views & Edge Cases) so earlier sprints unblock later ones without regression.
* **Acceptance Criteria & Guardrails:** Define clear "Definition of Done" criteria per sprint, including visual regression testing, viewport matrix verification, and linting rules (e.g., Stylelint/ESLint) to prevent future inline or hardcoded style drift.

### Validation & Standards
* Validate every finding against the companion knowledge base (`docs/responsiveness-kb.md`): its thresholds (§9), token scales (§2), and fix-ownership rule (§1.2) are the standard — a "violation" the KB does not define is an observation, not a finding.
* Flag fixes made at the WRONG layer (e.g., media-query band-aids over missing tokens) — the layer model is the backbone of the report.
