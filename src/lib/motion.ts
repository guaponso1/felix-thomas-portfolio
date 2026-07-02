/**
 * Central motion gate.
 *
 * Honors `prefers-reduced-motion: reduce` across every section (Lenis,
 * pinned gallery, drift shapes, entrance timelines). The `?motion=1`
 * query param force-enables kinetics for testing on machines whose OS
 * has animations disabled.
 */
export const motionEnabled = (): boolean => {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).has("motion")) return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};
