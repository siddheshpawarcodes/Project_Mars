export type SectionId =
  | 'hero'
  | 'capabilities'
  | 'work'
  | 'ignition'
  | 'liftoff'
  | 'orbit'
  | 'stats'
  | 'landing'
  | 'mission'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  /** Label in the side dot navigation. Sections without one are not listed. */
  nav?: string;
  /**
   * Where Mars sits while this section is on screen: "x,y,size,spin,light".
   * x / y are fractions of the screen (x: -1 left … 1 right, y: 0 centre … 1 top), size is the planet radius
   * relative to the screen height, light moves the sun up or down.
   */
  mars: string;
  /** Anchor the Mars key to the start / end of a tall section instead of its centre. */
  marsAt?: 'start' | 'end';
  /** A second Mars key at the end of the section (used by the stacking project cards). */
  marsEnd?: string;
}

/** Page order. The 3D scene reads these keys to move Mars from section to section. */
export const SECTIONS: SectionConfig[] = [
  { id: 'hero', nav: 'Mars', mars: '0,1.75,2.15,0.05,-0.55' },
  { id: 'capabilities', nav: 'Capabilities', mars: '0,0.78,0.26,0.05,0.3', marsAt: 'start' },
  { id: 'work', nav: 'Work', mars: '0,0.78,0.26,0.05,0.3', marsAt: 'start', marsEnd: '0,1.6,0.26,0.05,0.3' },
  { id: 'ignition', nav: 'Ignition', mars: '0.62,0.08,0.8,0.06,0.3' },
  { id: 'liftoff', nav: 'Liftoff', mars: '-0.64,-0.06,0.84,0.07,0.3' },
  { id: 'orbit', nav: 'Orbit', mars: '0.7,0,1.0,0.06,0.3' },
  { id: 'stats', mars: '0.3,-1.5,1.4,0.05,0.3' },
  { id: 'landing', nav: 'Landing', mars: '0,-1.5,1.5,0.05,0.3' },
  { id: 'mission', nav: 'Mission control', mars: '-0.68,0,0.88,0.06,0.3' },
  { id: 'contact', nav: 'Start', mars: '0,0.8,0.42,0.05,-0.1' },
];

/** Spread onto a `<section>` to give it its id and the data attributes the scene and navigation read. */
export function sectionProps(id: SectionId) {
  const s = SECTIONS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown section: ${id}`);
  return {
    id: s.id,
    'data-nav': s.nav,
    'data-mars': s.mars,
    'data-mars-at': s.marsAt,
    'data-mars-end': s.marsEnd,
  };
}

/** Sections shown in the side dot navigation. */
export const NAV_SECTIONS = SECTIONS.filter((s): s is SectionConfig & { nav: string } => Boolean(s.nav));
