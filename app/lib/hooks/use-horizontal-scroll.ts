'use client';

import { useEffect } from 'react';
import { clamp } from '../scene/math';

/**
 * Capabilities section: the page pins while you scroll, and the cards travel sideways (right to left).
 * Expects the markup in `ui/sections/capabilities.tsx` (#capabilities, #htrack, #hbar, #hmeta, .hcard).
 * The section's height is set here so the scroll distance matches the track length.
 */
const SPEED = 0.62; // lower = shorter scroll for the same travel

export function useHorizontalScroll() {
  useEffect(() => {
    const section = document.getElementById('capabilities');
    const track = document.getElementById('htrack');
    const bar = document.getElementById('hbar');
    const meta = document.getElementById('hmeta');
    if (!section || !track || !bar || !meta) return;
    const cards = [...track.querySelectorAll<HTMLElement>('.hcard')];
    let trackW = 0;
    let startX = 0;

    const size = () => {
      trackW = track.scrollWidth;
      startX = window.innerWidth * 0.9;
      section.style.height = `${(trackW + startX) * SPEED + window.innerHeight}px`;
    };

    const update = () => {
      const r = section.getBoundingClientRect();
      if (r.bottom < -50 || r.top > window.innerHeight + 50) return;
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = clamp(-r.top / total, 0, 1);
      const x = startX - p * (startX + trackW);
      track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
      const mid = window.innerWidth / 2;
      let nearest = 1;
      let nearestDist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(x + c.offsetLeft + c.offsetWidth / 2 - mid);
        if (d < nearestDist) {
          nearestDist = d;
          nearest = i + 1;
        }
        const k = clamp(d / window.innerWidth, 0, 1);
        c.style.transform = `scale(${(1 - k * 0.12).toFixed(3)})`;
        c.style.opacity = (1 - clamp(k - 0.5, 0, 1) * 0.8).toFixed(2);
      });
      meta.textContent = `Capabilities · ${String(nearest).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    };

    const relayout = () => {
      size();
      update();
    };

    relayout();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', relayout);
    window.addEventListener('load', relayout);
    // Web fonts change the track width once they arrive.
    document.fonts?.ready.then(relayout);
    const timer = window.setTimeout(relayout, 800);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', relayout);
      window.removeEventListener('load', relayout);
      window.clearTimeout(timer);
      section.style.height = '';
    };
  }, []);
}
