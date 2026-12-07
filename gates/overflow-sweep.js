/**
 * overflow-sweep.js — find every element that overflows the viewport horizontally.
 *
 * Usage: paste in DevTools console on any page/viewport (run at 320px first —
 * the reflow floor), or inject programmatically per breakpoint.
 * Intentionally strict: any horizontal scroll at 320px is a P0 unless the
 * section is an intentional horizontal scroller (see KB §5/§7).
 */
function overflowSweep({ tolerance = 1, root = document.documentElement } = {}) {
  const offenders = [];
  const viewportWidth = root.clientWidth;
  document.querySelectorAll('*').forEach((el) => {
    const overflow = el.scrollWidth - viewportWidth;
    if (overflow > tolerance) {
      offenders.push({
        element: el,
        tag: el.tagName.toLowerCase(),
        width: getComputedStyle(el).width,
        overflowPx: overflow,
        text: (el.textContent || '').trim().slice(0, 60),
      });
    }
  });
  if (offenders.length === 0) {
    console.info(`overflow-sweep: CLEAN at ${viewportWidth}px`);
  } else {
    console.warn(`overflow-sweep: ${offenders.length} offender(s) at ${viewportWidth}px`);
    offenders.forEach((o) => console.warn('OVERFLOW', o));
  }
  return offenders;
}

// Auto-run on paste:
overflowSweep();
