/**
 * Smoothly scrolls to a target element ID over a gentle editorial duration (default 1050ms)
 * using an easeInOutCubic curve.
 */
export function smoothScrollToId(id, duration = 1050) {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    target.scrollIntoView({ block: 'start' });
    return;
  }

  const headerOffset = 72;
  const startY = window.scrollY;
  const targetY =
    target.getBoundingClientRect().top + window.scrollY - headerOffset;
  const distance = targetY - startY;
  let startTime = null;

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}
