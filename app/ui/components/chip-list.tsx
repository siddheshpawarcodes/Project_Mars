import type { CSSProperties } from 'react';

/** Small glass tags, e.g. "Workshops · Roadmap · Tech strategy". */
export function ChipList({ items, delay, reveal = true }: { items: string[]; delay?: string; reveal?: boolean }) {
  return (
    <div className={reveal ? 'chips reveal' : 'chips'} style={delay ? ({ '--d': delay } as CSSProperties) : undefined}>
      {items.map((c) => (
        <span key={c}>{c}</span>
      ))}
    </div>
  );
}
