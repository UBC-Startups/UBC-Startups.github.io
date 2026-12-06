"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(query);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(query).matches;
}

// Consumers gate Motion's `initial` prop on this value, and Motion bakes
// whatever `initial` resolves to directly into the server-rendered HTML —
// if this returned false (motion assumed fine), a visitor with JavaScript
// disabled or failed would be stuck with content frozen at its pre-animation
// (invisible) state forever, since there's no hydration to correct it.
// Default to true (assume reduced motion) so server output is always
// immediately visible; a visitor who actually allows motion gets corrected
// moments after hydration, before the animation reaches a visible frame —
// the one tradeoff is no entrance animation on a page view that completes
// before that correction lands (e.g. a statically-prerendered first paint).
function getServerSnapshot() {
  return true;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
