/**
 * Smooth scrolling was removed in the v2 design: native scroll feels like an app.
 * This stub keeps older call sites working; it always reports no smooth scroller,
 * so they fall back to native scrolling.
 */
type SmoothScroller = {
  scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
};

export function getLenis(): SmoothScroller | null {
  return null;
}
