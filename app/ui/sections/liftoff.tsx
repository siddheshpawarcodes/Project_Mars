import { chapters } from '@/lib/data';
import { DesignCanvas } from '../visuals/design-canvas';
import { ChapterSection } from './chapter-section';

export function Liftoff() {
  return (
    <ChapterSection id="liftoff" chapter={chapters.liftoff}>
      <DesignCanvas />
    </ChapterSection>
  );
}
