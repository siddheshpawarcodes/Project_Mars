import { ButtonLink } from '../components/button';
import { capabilities } from '@/lib/data';
import { sectionProps } from '@/lib/sections';
import { capabilityArt } from '../visuals/capability-art';
import { SvgDefs } from '../visuals/svg-defs';
import './capabilities.css';

/**
 * Mars shrinks away and the cards slide in from the right. The pinning and sideways travel are driven by
 * `useHorizontalScroll` (see `lib/hooks`), which finds the elements by the ids used here.
 */
export function Capabilities() {
  return (
    <section {...sectionProps('capabilities')} className="hscroll">
      <SvgDefs />
      <div className="hpin">
        <div className="htrack" id="htrack">
          <div className="hintro">
            <div className="label">Capabilities · What we do</div>
            <h2>
              Everything you need to <em>reach orbit.</em>
            </h2>
            <p className="lead">
              Six disciplines, one crew. Keep scrolling and the toolkit we bring to every mission slides past.
            </p>
            <div className="hhint">Keep scrolling</div>
          </div>

          {capabilities.map((c) => (
            <article className="hcard" key={c.id}>
              <div className="hcin">
                <div className="hnum">
                  {c.num} <small>{c.tag}</small>
                </div>
                {capabilityArt[c.id]}
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="hchips">
                  {c.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <div className="hend">
            <div className="label">Next up</div>
            <h2>
              Ready for <em>liftoff?</em>
            </h2>
            <p className="lead">Here&rsquo;s a look at what happens when the toolkit meets a real mission.</p>
            <ButtonLink href="#contact">Start your mission</ButtonLink>
          </div>
        </div>
        <div className="hmeta" id="hmeta" aria-hidden="true">
          Capabilities · 01 / {String(capabilities.length).padStart(2, '0')}
        </div>
        <div className="hbar" aria-hidden="true">
          <i id="hbar" />
        </div>
      </div>
    </section>
  );
}
