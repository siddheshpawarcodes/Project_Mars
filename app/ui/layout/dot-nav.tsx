'use client';

import { useEffect, useState } from 'react';
import { NAV_SECTIONS } from '@/lib/sections';

/** Dots down the right edge: shows where you are and jumps to a chapter on click. Hidden on small screens. */
export function DotNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.scrollY + window.innerHeight * 0.5;
      let idx = 0;
      NAV_SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= mid) idx = i;
      });
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav className="dots" aria-label="Chapters">
      {NAV_SECTIONS.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className={i === active ? 'on' : undefined}
          aria-label={s.nav}
          aria-current={i === active ? 'true' : undefined}
          onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span>{s.nav}</span>
        </button>
      ))}
    </nav>
  );
}
