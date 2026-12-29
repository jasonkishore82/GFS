import { useEffect, useState } from 'react';
import Owl from '../components/Owl.jsx';
import { getDay } from '../data/index.js';
import { ThemeToggle } from '../lib/theme.jsx';
import { TARGETS } from '../lib/language.jsx';
import { speak } from '../lib/speech.js';
import { homeHref, schoolHref } from '../lib/router.js';

// The landing page: Finneas on his branch says hello in the three languages, and two
// signboards hang from the branch. GFS School is the graded course; Learning Lab is
// everything else on the site.
const FALLBACK = { de: 'Hallo', fr: 'bonjour', es: 'hola' };
const hello = getDay(1)?.words.find((w) => w.en === 'hello') || FALLBACK;

export default function Welcome() {
  const [playing, setPlaying] = useState(null);
  useEffect(() => {
    document.title = 'Welcome to GFS · German, French, Spanish';
  }, []);

  const say = (code) =>
    speak(hello[code], code, {
      onStart: () => setPlaying(code),
      onEnd: () => setPlaying((p) => (p === code ? null : p)),
    });

  return (
    <main className="welcome">
      <div>
        <div className="wrap welcome__bar">
          <span className="welcome__name">GFS</span>
          <ThemeToggle />
        </div>
        <div className="wrap welcome__top">
          <div className="welcome__say">
            <h1 className="welcome__hello">
              {TARGETS.map((t, i) => (
                <button
                  key={t.code}
                  type="button"
                  lang={t.code}
                  className={playing === t.code ? 'is-playing' : undefined}
                  onClick={() => say(t.code)}
                  title={`Hear it in ${t.english}`}
                >
                  {hello[t.code]}
                  {i < TARGETS.length - 1 ? ',' : '.'}
                </button>
              ))}
            </h1>
            <p className="welcome__lead">I'm Finneas. Tap a hello to hear it, then pick a sign.</p>
          </div>
          <div className="welcome__owl">
            <Owl size={330} perch={false} />
          </div>
        </div>
      </div>

      <div className="welcome__branch" aria-hidden="true">
        <svg viewBox="0 0 100 18" preserveAspectRatio="none">
          <path d="M100 0 V18 C80 16.5 60 15.5 40 12.5 C24 10 12 8.5 3 6 Q1.5 3 3 0 Z" />
        </svg>
        <Leaf className="welcome__leaf welcome__leaf--a" />
        <Leaf className="welcome__leaf welcome__leaf--b" />
      </div>

      <nav className="wrap signs" aria-label="Where to start">
        <a className="sign sign--school" href={schoolHref}>
          <span className="sign__line" />
          <strong>GFS School</strong>
          <span>Grade 1 is open in three languages. Grades 2 to 12 are on the way</span>
        </a>
        <a className="sign sign--lab" href={homeHref}>
          <span className="sign__line" />
          <strong>Learning Lab</strong>
          <span>Word cards, grammar, daily words and tests</span>
        </a>
      </nav>
    </main>
  );
}

function Leaf({ className }) {
  return (
    <svg className={className} viewBox="0 0 16 15">
      <path d="M0 15 C0 6 8 0 16 0 C16 9 9 15 0 15 Z" />
    </svg>
  );
}
