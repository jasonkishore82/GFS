import { useEffect } from 'react';
import Owl from '../components/Owl.jsx';
import { ThemeToggle } from '../lib/theme.jsx';
import { homeHref, schoolHref } from '../lib/router.js';

// The landing page: Finneas says hello, and two doors lead on.
// GFS School is the graded course (coming soon); Learning Lab is everything already on the site.
export default function Welcome() {
  useEffect(() => {
    document.title = 'Welcome to GFS · German, French, Spanish';
  }, []);

  return (
    <main className="welcome">
      <div className="welcome__theme">
        <ThemeToggle />
      </div>
      <div className="welcome__inner">
        <div className="welcome__owl">
          <Owl size={168} />
        </div>
        <p className="welcome__kicker">German · French · Spanish</p>
        <h1>Welcome to GFS</h1>
        <p className="welcome__lead">
          Hi, I'm Finneas. Pick where you'd like to start today.
        </p>

        <div className="welcome__doors">
          <a className="door door--school" href={schoolHref}>
            <span className="door__badge">Coming soon</span>
            <span className="door__icon" aria-hidden="true">
              <SchoolIcon />
            </span>
            <strong>GFS School</strong>
            <span>12 grades, from first words to confident speaking</span>
          </a>
          <a className="door door--lab" href={homeHref}>
            <span className="door__icon" aria-hidden="true">
              <LabIcon />
            </span>
            <strong>Learning Lab</strong>
            <span>Lessons, word cards, grammar, routine and tests</span>
          </a>
        </div>
      </div>
    </main>
  );
}

function SchoolIcon() {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 18 L24 8 L44 18 L24 28 Z" />
      <path d="M12 22 V32 C12 36 18 39 24 39 C30 39 36 36 36 32 V22" />
      <path d="M44 18 V30" />
    </svg>
  );
}

function LabIcon() {
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 6 H30" />
      <path d="M20 6 V18 L9 37 C7.5 40 9.5 42 12.5 42 H35.5 C38.5 42 40.5 40 39 37 L28 18 V6" />
      <path d="M14 30 H34" />
      <circle cx="21" cy="35" r="1.5" fill="currentColor" />
      <circle cx="28" cy="34" r="1.5" fill="currentColor" />
    </svg>
  );
}
