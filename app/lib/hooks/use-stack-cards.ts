'use client';

import { useEffect } from 'react';
import { clamp } from '../scene/math';

/**
 * Selected-missions section: cards rise from the bottom and stack. For each card we publish `--t` (0–1),
 * how far the *next* card has covered it, and the CSS uses that to dim and shrink the one underneath.
 */
export function useStackCards() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>('.mcard')];
    if (!cards.length) return;
    const update = () => {
      const H = window.innerHeight;
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) {
          c.style.setProperty('--t', '0');
          return;
        }
        const stick = H * 0.12 + (i + 1) * 30;
        const t = clamp((H * 0.95 - next.getBoundingClientRect().top) / (H * 0.95 - stick), 0, 1);
        c.style.setProperty('--t', t.toFixed(3));
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
}
