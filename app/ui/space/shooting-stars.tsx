'use client';

import { useEffect } from 'react';
import { rnd } from '@/lib/scene/math';

/** Every so often a short streak crosses the upper sky. Skipped entirely for reduced-motion users. */
export function ShootingStars() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const fire = () => {
      const s = document.createElement('div');
      s.className = 'shoot';
      s.setAttribute('aria-hidden', 'true');
      s.style.left = `${rnd(4, 70)}vw`;
      s.style.top = `${rnd(3, 38)}vh`;
      document.body.appendChild(s);
      window.setTimeout(() => s.remove(), 1400);
      timer = window.setTimeout(fire, rnd(5500, 12000));
    };
    timer = window.setTimeout(fire, rnd(2500, 6000));
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
