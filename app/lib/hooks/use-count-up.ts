'use client';

import { useEffect } from 'react';

/**
 * Counts numbers up when they scroll into view. Mark an element with
 * `data-count="120"`, and optionally `data-dec="1"` (decimals) and `data-suffix="%"`.
 */
export function useCountUp() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames = new Set<number>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          const end = parseFloat(el.dataset.count ?? '0');
          const dec = Number(el.dataset.dec ?? 0);
          const suffix = el.dataset.suffix ?? '';
          if (reduced) {
            el.textContent = end.toFixed(dec) + suffix;
            return;
          }
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, Math.max(0, (now - start) / 2000));
            el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suffix;
            if (p < 1) frames.add(requestAnimationFrame(tick));
          };
          frames.add(requestAnimationFrame(tick));
        }),
      { threshold: 0.6 },
    );
    document.querySelectorAll('[data-count]').forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, []);
}
