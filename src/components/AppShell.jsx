import Owl from './Owl.jsx';
import { CalendarIcon, CardsIcon, ChartIcon, PathIcon, TestIcon } from './Icons.jsx';
import { ThemeToggle } from '../lib/theme.jsx';
import { assessmentHref, homeHref, progressHref, routineHref, welcomeHref, wordsHref } from '../lib/router.js';

const NAV = [
  { id: 'learn', label: 'Learn', href: homeHref, Icon: PathIcon, match: ['learn'] },
  { id: 'words', label: 'Words', href: wordsHref, Icon: CardsIcon, match: ['words', 'section', 'body', 'family', 'grammar', 'grammar-topic'] },
  { id: 'routine', label: 'Routine', href: routineHref, Icon: CalendarIcon, match: ['routine', 'day'] },
  { id: 'assessment', label: 'Assessment', href: assessmentHref, Icon: TestIcon, match: ['assessment'] },
  { id: 'progress', label: 'Progress', href: progressHref, Icon: ChartIcon, match: ['progress'] },
];

export function Header({ route, nav = true }) {
  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        <a className="brand" href={welcomeHref}>
          <Owl size={36} label="" />
          <span>GFS</span>
        </a>
        {nav && (
        <nav className="topnav" aria-label="Main">
          {NAV.map(({ id, label, href, Icon, match }) => (
            <a key={id} href={href} className={match.includes(route.name) ? 'is-active' : undefined}>
              <Icon />
              {label}
            </a>
          ))}
        </nav>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}

export function TabBar({ route }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {NAV.map(({ id, label, href, Icon, match }) => (
        <a key={id} href={href} className={match.includes(route.name) ? 'is-active' : undefined}>
          <Icon />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>Recordings: Microsoft Edge text-to-speech.</p>
      </div>
    </footer>
  );
}
