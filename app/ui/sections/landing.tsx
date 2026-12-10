import type { CSSProperties } from 'react';
import { chapters, gauges } from '@/lib/data';
import { sectionProps } from '@/lib/sections';
import { LaunchPad } from '../space/launch-pad';
import { ChapterText } from './chapter-section';
import './landing.css';

const d = (s: string) => ({ '--d': s }) as CSSProperties;

/** "Three. Two. One. Live." — the launch button and four quality gauges. */
export function Landing() {
  return (
    <section {...sectionProps('landing')}>
      <div className="content">
        <ChapterText chapter={chapters.landing} />
        <LaunchPad />
        <div className="gauges reveal" style={d('.4s')}>
          {gauges.map((g) => (
            <div className="gauge" style={{ '--v': g.value } as CSSProperties} key={g.label}>
              <div className="ring">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle className="ticks" cx="60" cy="60" r="56" />
                  <circle className="trk" cx="60" cy="60" r="48" />
                  <circle className="arc" cx="60" cy="60" r="48" pathLength="100" />
                </svg>
                <b>
                  <span data-count={g.value}>0</span>
                </b>
              </div>
              <small>{g.label}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
