import Owl from './Owl.jsx';
import { BodyIcon, CardsIcon, ChartIcon, PathIcon, PlayIcon } from './Icons.jsx';
import { bodyHref, cardsHref, homeHref, playHref, progressHref } from '../lib/router.js';

const NAV = [
  { id: 'home', label: 'Timeline', href: homeHref, Icon: PathIcon, match: ['home', 'day'] },
  { id: 'cards', label: 'Word cards', href: cardsHref, Icon: CardsIcon, match: ['cards', 'section'] },
  { id: 'body', label: 'Body', href: bodyHref, Icon: BodyIcon, match: ['body'] },
  { id: 'play', label: 'Play', href: playHref, Icon: PlayIcon, match: ['play'] },
  { id: 'progress', label: 'Progress', href: progressHref, Icon: ChartIcon, match: ['progress'] },
];

export function Header({ route }) {
  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        <a className="brand" href={homeHref}>
          <Owl size={38} label="" />
          <span>GFS</span>
        </a>
        <nav className="topnav" aria-label="Main">
          {NAV.map(({ id, label, href, match }) => (
            <a key={id} href={href} className={match.includes(route.name) ? 'is-active' : undefined}>
              {label}
            </a>
          ))}
        </nav>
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
        <p>Recordings: Microsoft Edge text-to-speech (Ava, Katja, Denise, Elvira).</p>
        <p>New words are added every day.</p>
      </div>
    </footer>
  );
}
