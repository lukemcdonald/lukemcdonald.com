export function isReducedMotionPreferred() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
