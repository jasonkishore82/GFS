import Owl from './Owl.jsx';
import { CalendarIcon, CardsIcon, ChartIcon, FlaskIcon, HomeIcon, OppositesIcon, PathIcon, SchoolIcon, TestIcon, BookIcon } from './Icons.jsx';
import { LEARN } from '../lib/features.js';
import { ThemeToggle } from '../lib/theme.jsx';
import { assessmentHref, grade1Href, homeHref, progressHref, routineHref, schoolHref, sectionHref, welcomeHref, wordsHref } from '../lib/router.js';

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

// GFS School has a small menu of its own: the way out to the other two places, and into the grades.
const SCHOOL_NAV = [
  { id: 'welcome', label: 'Welcome', href: welcomeHref, Icon: HomeIcon },
  { id: 'lab', label: 'Learning Lab', href: homeHref, Icon: FlaskIcon },
  { id: 'school', label: 'All grades', href: schoolHref, Icon: SchoolIcon },
  { id: 'grade1', label: 'Grade 1', href: grade1Href(), Icon: BookIcon },
];
export function SchoolLinks({ here, icons = false }) {
  return SCHOOL_NAV.map(({ id, label, href, Icon }) => (
    <a key={id} href={href} className={here === id ? 'is-active' : undefined} aria-current={here === id ? 'page' : undefined}>
      {icons && <Icon />}
      <span>{label}</span>
    </a>
  ));
}
export function SchoolBar({ here }) {
  return (
    <nav className="tabbar tabbar--school" aria-label="Main">
      <SchoolLinks here={here} icons />
    </nav>
  );
}

// The menu. On a wide screen it is a panel floating at the side, with Finneas sitting on its
// top edge; the page is laid out beside it. On a phone or tablet it is only the logo and the
// dark mode switch at the top of the page, and TabBar holds the links.
// school names the page of GFS School that is open; the panel then holds the School menu.
export function SidePanel({ route, school }) {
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
        <nav className="side__nav" aria-label="Main">
          {school ? <SchoolLinks here={school} icons /> : <NavLinks route={route} />}
        </nav>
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
