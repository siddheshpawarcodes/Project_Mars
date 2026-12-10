import { chapters } from '@/lib/data';
import { DiscoveryBoard } from '../visuals/discovery-board';
import { ChapterSection } from './chapter-section';

export function Ignition() {
  return (
    <ChapterSection id="ignition" chapter={chapters.ignition}>
      <DiscoveryBoard />
    </ChapterSection>
  );
}
