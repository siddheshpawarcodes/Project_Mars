import { Capabilities } from '@/ui/sections/capabilities';
import { Contact } from '@/ui/sections/contact';
import { Hero } from '@/ui/sections/hero';
import { Ignition } from '@/ui/sections/ignition';
import { Landing } from '@/ui/sections/landing';
import { Liftoff } from '@/ui/sections/liftoff';
import { Mission } from '@/ui/sections/mission';
import { Orbit } from '@/ui/sections/orbit';
import { Stats } from '@/ui/sections/stats';
import { Work } from '@/ui/sections/work';

/** The whole page, in story order. To reorder or remove a section, change it here and in lib/sections.ts. */
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Capabilities />
      <Work />
      <Ignition />
      <Liftoff />
      <Orbit />
      <Stats />
      <Landing />
      <Mission />
      <Contact />
    </main>
  );
}
