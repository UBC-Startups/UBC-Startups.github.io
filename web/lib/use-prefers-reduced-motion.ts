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

// Consumers gate Motion's `initial` prop on this value, and `initial` is only
// ever read on a component's first mount — if this returned true (the old
// behavior), every statically-prerendered page would permanently bake
// initial={false} into its first paint, since the real per-visitor OS
// preference can't be known at build time. That silently skipped every
// entrance animation for every visitor, motion-sensitive or not, since
// correcting the value after hydration can no longer replay `initial`.
// Default to false (assume motion is fine); the rare visitor who actually
// prefers reduced motion gets corrected to true moments later, before the
// animation reaches a visible frame.
function getServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
