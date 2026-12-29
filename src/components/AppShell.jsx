import Owl from './Owl.jsx';
import { CalendarIcon, CardsIcon, ChartIcon, OppositesIcon, PathIcon, TestIcon } from './Icons.jsx';
import { LEARN } from '../lib/features.js';
import { ThemeToggle } from '../lib/theme.jsx';
import { assessmentHref, homeHref, progressHref, routineHref, sectionHref, welcomeHref, wordsHref } from '../lib/router.js';

const NAV = [
  LEARN && { id: 'learn', label: 'Learn', href: homeHref, Icon: PathIcon, match: ['learn'] },
  { id: 'words', label: 'Words', href: wordsHref, Icon: CardsIcon, match: ['words', 'section', 'body', 'family', 'grammar', 'grammar-topic'] },
  { id: 'antonyms', label: 'Antonyms', href: sectionHref('antonyms'), Icon: OppositesIcon, match: ['antonyms'] },
  { id: 'routine', label: 'Routine', href: routineHref, Icon: CalendarIcon, match: ['routine', 'day'] },
  { id: 'assessment', label: 'Assessment', href: assessmentHref, Icon: TestIcon, match: ['assessment'] },
  { id: 'progress', label: 'Progress', href: progressHref, Icon: ChartIcon, match: ['progress'] },
].filter(Boolean);

function NavLinks({ route }) {
  // Antonyms is a topic page with its own place in the menu.
  const page = route.name === 'section' && route.section === 'antonyms' ? 'antonyms' : route.name;
  return NAV.map(({ id, label, href, Icon, match }) => {
    const active = match.includes(page);
    return (
      <a key={id} href={href} className={active ? 'is-active' : undefined} aria-current={active ? 'page' : undefined}>
        <Icon />
        <span>{label}</span>
      </a>
    );
  });
}

// The menu. On a wide screen it is a panel floating at the side, with Finneas sitting on its
// top edge; the page is laid out beside it. On a phone or tablet it is only the logo and the
// dark mode switch at the top of the page, and TabBar holds the links.
// nav={false} leaves the links out (GFS School stands on its own).
export function SidePanel({ route, nav = true }) {
  return (
    <header className="side">
      <span className="side__owl" aria-hidden="true">
        <Owl size={84} label="" perch={false} />
      </span>
      <div className="side__panel">
        <a className="brand" href={welcomeHref} aria-label="GFS, welcome page">
          <span className="brand__owl">
            <Owl size={38} label="" perch={false} />
          </span>
          GFS
        </a>
        {nav && (
          <nav className="side__nav" aria-label="Main">
            <NavLinks route={route} />
          </nav>
        )}
        <div className="side__theme">
          <span aria-hidden="true">Dark mode</span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function TabBar({ route }) {
  return (
    <nav className="tabbar" aria-label="Main">
      <NavLinks route={route} />
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>Recordings: Microsoft Edge text-to-speech.</p>
      </div>
    </footer>
  );
}
