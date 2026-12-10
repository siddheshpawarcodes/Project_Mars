import type { ReactNode } from 'react';
import './chapter.css';

/** The chamfered glass panel that frames each chapter's drawing. `data-par` makes it drift as you scroll. */
export function GlassFrame({ children, vinClassName }: { children: ReactNode; vinClassName?: string }) {
  return (
    <div className="vframe" data-par="60">
      <div className={vinClassName ? `vin ${vinClassName}` : 'vin'}>{children}</div>
    </div>
  );
}
