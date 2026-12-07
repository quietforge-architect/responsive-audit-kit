/**
 * overflow-sweep.js — find horizontal overflow, attribute the culprits.
 *
 * Usage: paste in DevTools console on any page/viewport (run at 320px first —
 * the reflow floor), or import and call programmatically.
 *
 * v2 doctrine (aligned with KB §5/§9):
 *   P0 = PAGE-level horizontal scroll (documentElement.scrollWidth > clientWidth).
 *   The sweep only reports per-element offenders when the page actually
 *   overflows, and attributes the culprits — elements extending past the
 *   viewport edge while NOT being inside an intentional horizontal scroller.
 *   It also separately reports CLIPPED content (scrollWidth > clientWidth with
 *   overflow-x: hidden) — that's silent content loss, not a scrollbar bug.
 */
function overflowSweep({ tolerance = 1 } = {}) {
  const docEl = document.documentElement;
  const viewport = docEl.clientWidth;
  const pageOverflowPx = docEl.scrollWidth - viewport;

  const insideIntentionalScroller = (el) => {
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const ox = getComputedStyle(n).overflowX;
      if (ox === "auto" || ox === "scroll") return true;
    }
    return false;
  };

  const report = { viewportPx: viewport, pageOverflowPx, culprits: [], clipped: [] };

  if (pageOverflowPx > tolerance) {
    console.warn(`overflow-sweep: PAGE overflows by ${pageOverflowPx}px at ${viewport}px — P0`);
    document.querySelectorAll("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      const pastEdge =
        r.right > viewport + tolerance || r.left < -tolerance;
      if (pastEdge && !insideIntentionalScroller(el)) {
        const entry = {
          element: el,
          tag: el.tagName.toLowerCase(),
          width: getComputedStyle(el).width,
          pastEdgePx: Math.round(Math.max(r.right - viewport, -r.left)),
          text: (el.textContent || "").trim().slice(0, 60),
        };
        report.culprits.push(entry);
        console.warn("CULPRIT", entry);
      }
    });
    if (report.culprits.length === 0) {
      console.warn(
        "overflow-sweep: page overflows but no single culprit past the edge — check 100vw usage, negative margins, or box-shadows on full-bleed sections (KB §8)"
      );
    }
  } else {
    console.info(`overflow-sweep: PAGE CLEAN at ${viewport}px`);
  }

  // Clipped content: element's content wider than its own box, hidden overflow.
  // The user can't scroll to it and doesn't know it's gone — silent truncation.
  document.querySelectorAll("*").forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.overflowX === "hidden" && el.scrollWidth - el.clientWidth > tolerance) {
      const entry = {
        element: el,
        tag: el.tagName.toLowerCase(),
        clippedPx: el.scrollWidth - el.clientWidth,
        text: (el.textContent || "").trim().slice(0, 60),
      };
      report.clipped.push(entry);
      console.warn("CLIPPED (content lost, no scroll possible)", entry);
    }
  });

  return report;
}

// Auto-run on paste (paste-friendly); safe to import: guarded to run once per load.
if (typeof window !== "undefined" && !window.__overflowSweepRan) {
  window.__overflowSweepRan = true;
  overflowSweep();
}
