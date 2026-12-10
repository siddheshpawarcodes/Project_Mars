import { ButtonLink } from '../components/button';
import { MENU, SITE } from '@/lib/site';
import './layout.css';

export function Header() {
  return (
    <header>
      <a className="logo" href="#hero" aria-label={`${SITE.name} — back to top`}>
        <i />
        {SITE.name}
      </a>
      <nav className="menu" aria-label="Main">
        {MENU.map((m) => (
          <a key={m.href} className="l" href={m.href}>
            {m.label}
          </a>
        ))}
        <ButtonLink href="#contact" small>
          Start a project
        </ButtonLink>
      </nav>
    </header>
  );
}
