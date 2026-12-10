'use client';

import { useEffect, useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

/** Bottom-left readout: a made-up Mars surface temperature and a mission clock that counts since you arrived. */
export function Ticker() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    const id = window.setInterval(() => setSeconds(Math.floor((performance.now() - t0) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = seconds;
  const temp = -63 + Math.sin(s / 3) * 1.6 + Math.sin(s * 1.7) * 0.3;
  return (
    <div className="ticker" aria-hidden="true">
      <span>
        Mars surface <b>{temp.toFixed(1)}°C</b>
      </span>
      <span>
        Mission{' '}
        <b>
          T+ {pad(Math.floor(s / 3600))}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}
        </b>
      </span>
    </div>
  );
}
