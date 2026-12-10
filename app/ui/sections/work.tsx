import type { CSSProperties } from 'react';
import { projects } from '@/lib/data';
import { sectionProps } from '@/lib/sections';
import { projectArt } from '../visuals/project-art';
import './work.css';

/** Case-study cards that rise from the bottom and stack. The stacking effect is `useStackCards`. */
export function Work() {
  return (
    <section {...sectionProps('work')} className="vstack">
      <div className="vsintro">
        <div className="label">Selected missions</div>
        <h2>
          Proven on real <em>launches.</em>
        </h2>
        <p className="lead">
          A few placeholder case studies to show how this section will look &mdash; we&rsquo;ll swap in your real work.
        </p>
      </div>
      <div className="mcards" id="mcards">
        {projects.map((p, i) => (
          <article className="mcard" style={{ '--i': i } as CSSProperties} key={p.id}>
            <div className="mfr">
              <div className="min">
                <div className="minfo">
                  <div className="mtag">
                    {String(i + 1).padStart(2, '0')} · {p.tag}
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <div className="mstats">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <b>{s.value}</b>
                        <small>{s.label}</small>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mvis">{projectArt[p.id]}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mnote">Placeholder projects</p>
    </section>
  );
}
