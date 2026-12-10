'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { Button } from '../components/button';
import { launchFx } from '@/lib/scene/state';
import { rnd, sleep } from '@/lib/scene/math';

const ROCKET = `<svg viewBox="0 0 40 96" aria-hidden="true"><path d="M20 0C30 14 33 30 32 58H8C7 30 10 14 20 0Z" fill="#f6f1ea"/><path d="M20 0C30 14 33 30 32 58H22C24 34 23 14 20 0Z" fill="#d9d1c7"/><circle cx="20" cy="29" r="5" fill="#0a0a0a" stroke="#ee6a3a" stroke-width="2"/><path d="M8 44L0 68L8 62ZM32 44L40 68L32 62Z" fill="#ee6a3a"/><path d="M12 58H28L24 70H16Z" fill="#8a3a1c"/><path class="flame" d="M13 70Q20 118 27 70Z" fill="#ff9a4d"/><path class="flame" d="M17 70Q20 98 23 70Z" fill="#fff1c9"/></svg>`;

/** Adds a positioned effect element (smoke, ember, flash...) to the page and returns it. */
function spawn(cls: string, x: number, y: number, style: Record<string, string> = {}) {
  const el = document.createElement('div');
  el.className = cls;
  el.setAttribute('aria-hidden', 'true');
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  for (const [k, v] of Object.entries(style)) {
    if (k.startsWith('--')) el.style.setProperty(k, v);
    else el.style.setProperty(k, v);
  }
  document.body.appendChild(el);
  return el;
}

/**
 * The interactive moment: a countdown, then a rocket launches from the button. The rocket and its
 * smoke are plain DOM elements; Mars spins up and the camera rumbles through `launchFx`.
 */
export function LaunchPad() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const [status, setStatus] = useState('Standing by');
  const [label, setLabel] = useState('Launch');
  const [disabled, setDisabled] = useState(false);

  async function launch() {
    const btn = buttonRef.current;
    if (!btn || busy.current) return;
    busy.current = true;
    setDisabled(true);
    const main = document.getElementById('main');
    const r = btn.getBoundingClientRect();
    const padX = r.left + r.width / 2;
    const padY = r.top - 6;

    const rocket = spawn('rocket shake', padX - 23, padY - 112);
    rocket.innerHTML = ROCKET;
    const glow = spawn('padglow', padX, padY, { width: '260px', height: '110px' });

    for (const t of ['T-3', 'T-2', 'T-1']) {
      setStatus(t);
      if (t === 'T-1') {
        main?.classList.add('rumble');
        launchFx.shake = 0.03;
      }
      await sleep(850);
    }
    setStatus('Ignition');
    launchFx.shake = 0.07;
    launchFx.boost = 9;
    spawn('flash', 0, 0);
    spawn('ring2', padX, padY, { width: '120px', height: '46px' });
    for (let i = 0; i < 22; i++) {
      const s = rnd(60, 130);
      const dir = Math.random() < 0.5 ? -1 : 1;
      spawn('smoke', padX - s / 2 + rnd(-30, 30), padY - s / 2 + rnd(-6, 6), {
        width: `${s}px`, height: `${s}px`, '--dx': `${dir * rnd(60, 260)}px`, '--dy': `${rnd(-20, 30)}px`,
      });
      if (i % 3 === 0) await sleep(40);
    }
    rocket.classList.remove('shake');
    const anim = rocket.animate(
      [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-150vh) scale(.75)' }],
      { duration: 2900, easing: 'cubic-bezier(.62,0,1,.45)', fill: 'forwards' },
    );
    glow.remove();
    setStatus('Liftoff');
    const trail = window.setInterval(() => {
      const b = rocket.getBoundingClientRect();
      const p = spawn('puff', b.left + b.width / 2 - 9, b.bottom - 18, { '--dx': `${rnd(-26, 26)}px` });
      window.setTimeout(() => p.remove(), 1000);
      for (let i = 0; i < 2; i++) {
        const e = spawn('ember', b.left + b.width / 2 + rnd(-8, 8), b.bottom - 10, {
          '--dx': `${rnd(-90, 90)}px`, '--dy': `${rnd(60, 200)}px`,
        });
        window.setTimeout(() => e.remove(), 1150);
      }
    }, 24);
    window.setTimeout(() => {
      main?.classList.remove('rumble');
      launchFx.shake = 0.02;
    }, 1200);
    await anim.finished;
    window.clearInterval(trail);
    rocket.remove();
    launchFx.shake = 0;
    document.querySelectorAll('.smoke,.ring2,.flash').forEach((n) => n.remove());
    setStatus('Orbit achieved — your project is live');
    setLabel('Launch again');
    setDisabled(false);
    busy.current = false;
  }

  return (
    <>
      <Button ref={buttonRef} className="reveal" style={{ '--d': '.3s' } as CSSProperties} disabled={disabled} onClick={launch}>
        {label}
      </Button>
      <div className="launch-status" role="status" aria-live="polite">
        {status}
      </div>
    </>
  );
}
