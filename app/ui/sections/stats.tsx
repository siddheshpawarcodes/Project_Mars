import type { CSSProperties } from 'react';
import { services, stats } from '@/lib/data';
import { sectionProps } from '@/lib/sections';
import './stats.css';

const d = (s: string) => ({ '--d': s }) as CSSProperties;

/** The sand-coloured panel: numbers on the left, "what we build" on the right. */
export function Stats() {
  return (
    <section {...sectionProps('stats')}>
      <div className="panel">
        <div className="pgrid">
          <div>
            <div className="label reveal">Mission log</div>
            <h2 className="reveal" style={d('.1s')}>
              Proven in <em>flight.</em>
            </h2>
            <p className="sub reveal" style={d('.2s')}>
              A few numbers from the missions we&rsquo;ve flown so far.
            </p>
            <div className="statgrid">
              {stats.map((s, i) => (
                <div className="stat reveal" style={i ? d(`${i * 0.1}s`) : undefined} key={s.label}>
                  <b>
                    <span data-count={s.value} data-dec={s.decimals} data-suffix={s.suffix}>
                      0
                    </span>
                  </b>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
            <p className="note reveal">Placeholder numbers</p>
          </div>
          <div className="build">
            <h3 className="reveal">What we build</h3>
            <ul>
              {services.map((s, i) => (
                <li className="reveal" style={i ? d(`${(i * 0.06).toFixed(2)}s`) : undefined} key={s.title}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  <div>
                    <b>{s.title}</b>
                    <small>{s.text}</small>
                  </div>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
