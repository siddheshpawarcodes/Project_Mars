import type { CSSProperties } from 'react';
import { ButtonLink } from '../components/button';
import { SITE } from '@/lib/site';
import { sectionProps } from '@/lib/sections';
import './hero.css';

const d = (s: string) => ({ '--d': s }) as CSSProperties;

export function Hero() {
  return (
    <section {...sectionProps('hero')}>
      <div className="hero-copy">
        <h1 className="reveal">{SITE.name}</h1>
        <p className="tagline reveal" style={d('.15s')}>
          We take your business <em>further</em>
        </p>
        <ButtonLink href="#contact" className="reveal" style={d('.3s')}>
          Start your mission
        </ButtonLink>
        <p className="blurb reveal" style={d('.45s')}>
          {SITE.description}
        </p>
      </div>
      <div className="scrollcue" aria-hidden="true">
        Scroll to begin
      </div>
    </section>
  );
}
