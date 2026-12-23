import { useEffect } from 'react';
import { sections } from '../data/index.js';
import { sectionHref } from '../lib/router.js';
import Doodle from '../components/Doodle.jsx';

export default function Cards() {
  useEffect(() => {
    document.title = 'Word cards · GFS';
  }, []);
  return (
    <main className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Word cards</p>
        <h1>Learn words by topic.</h1>
        <p className="muted">Each section gathers words from the days, plus a few of its own.</p>
      </header>
      <ul className="tiles">
        {sections.map((s) => (
          <li key={s.id}>
            <a className="tile card" href={sectionHref(s.id)}>
              {s.cover ? (
                <Doodle id={s.cover} size={72} />
              ) : (
                <span className="tile__numeral" aria-hidden="true">
                  1 2 3
                </span>
              )}
              <strong>{s.title}</strong>
              <span className="muted">
                {s.count} {s.kind === 'numbers' ? 'numbers' : 'words'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
