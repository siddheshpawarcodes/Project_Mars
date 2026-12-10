import type { CSSProperties, ReactNode } from 'react';
import { ChipList } from '../components/chip-list';
import { sectionProps, type SectionId } from '@/lib/sections';
import type { Chapter } from '@/lib/definitions';

const d = (s: string) => ({ '--d': s }) as CSSProperties;

/** Shared layout for Ignition, Liftoff, Orbit and Mission control: words on one side, a glass visual on the other. */
export function ChapterSection({ id, chapter, children }: { id: SectionId; chapter: Chapter; children: ReactNode }) {
  return (
    <section {...sectionProps(id)} className={`chapter ${chapter.side ?? 'left'}`}>
      <div className="content">
        <ChapterText chapter={chapter} />
        <ChipList items={chapter.chips} delay=".3s" />
      </div>
      <div className="visual reveal" style={d('.25s')}>
        {children}
      </div>
    </section>
  );
}

/** Big outlined number, label, headline and lead paragraph (also used by the Landing section). */
export function ChapterText({ chapter }: { chapter: Chapter }) {
  return (
    <>
      <div className="num" data-par="-90" aria-hidden="true">
        {chapter.num}
      </div>
      <div className="label reveal">{chapter.label}</div>
      <h2 className="reveal" style={d('.1s')}>
        {chapter.title} <em>{chapter.accent}</em>
        {chapter.after}
      </h2>
      <p className="lead reveal" style={d('.2s')}>
        {chapter.lead}
      </p>
    </>
  );
}
