import { chapters } from '@/lib/data';
import { MonitoringDashboard } from '../visuals/monitoring-dashboard';
import { ChapterSection } from './chapter-section';

export function Mission() {
  return (
    <ChapterSection id="mission" chapter={chapters.mission}>
      <MonitoringDashboard />
    </ChapterSection>
  );
}
