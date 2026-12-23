import { useEffect } from 'react';
import { sections } from '../data/index.js';
import { days, formatDate } from '../data/index.js';
import { dayHref, sectionHref } from '../lib/router.js';
import Doodle from '../components/Doodle.jsx';

export default function Words() {
  useEffect(() => {
    document.title = 'Words · GFS';
  }, []);
  return (
    <main className="wrap page">
      <header className="page-head">
        <h1>Words</h1>
        <p className="muted">Every word, by topic and by day.</p>
      </header>

      <section>
        <h2 className="section-title">Topics</h2>
        <ul className="tiles">
          {sections.map((s) => (
            <li key={s.id}>
              <a className="tile" href={sectionHref(s.id)}>
                {s.cover ? (
                  <Doodle id={s.cover} size={64} />
                ) : (
                  <span className="tile__numeral" aria-hidden="true">
                    123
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
      </section>

      <section>
        <h2 className="section-title">Days</h2>
        <ul className="daylist">
          {days.map((d) => (
            <li key={d.day}>
              <a className="dayrow" href={dayHref(d.day)}>
                <strong>Day {d.day}</strong>
                <span className="muted">{formatDate(d.date, 'short')}</span>
                <span className="muted dayrow__count">
                  {d.words.length} words{d.numbers?.length ? `, ${d.numbers.length} numbers` : ''}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
