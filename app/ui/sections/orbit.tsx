import './orbit.css';
import { chapters } from '@/lib/data';
import { CodeEditor } from '../visuals/code-editor';
import { ChapterSection } from './chapter-section';

export function Orbit() {
  return (
    <ChapterSection id="orbit" chapter={chapters.orbit}>
      <CodeEditor />
    </ChapterSection>
  );
}
