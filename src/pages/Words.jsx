import { useEffect } from 'react';
import { getSection, grammarTopics, sections } from '../data/index.js';
import { bodyHref, familyPortraitHref, grammarHref, sectionHref } from '../lib/router.js';
import Doodle from '../components/Doodle.jsx';

export default function Words() {
  const antonyms = getSection('antonyms');
  useEffect(() => {
    document.title = 'Words · GFS';
  }, []);
  return (
    <main className="wrap page">
      <header className="page-head">
        <h1>Words</h1>
        <p className="muted">Every word, by topic.</p>
      </header>

      {antonyms && (
        <a className="antonyms-hero" href={sectionHref(antonyms.id)}>
          <span className="antonyms-hero__art" aria-hidden="true">
            <Doodle id="big" size={48} />
            <span className="antonyms-hero__vs">⇄</span>
            <Doodle id="small" size={48} />
          </span>
          <div>
            <h2>{antonyms.title}</h2>
            <p className="muted">
              {antonyms.pairs.length} opposite pairs, with a matching game and a quiz.
            </p>
          </div>
          <span className="antonyms-hero__go">Start →</span>
        </a>
      )}

      <section>
        <ul className="tiles">
          {sections.filter((s) => s.kind !== 'antonyms').map((s) => (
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
          <li>
            <a className="tile" href={grammarHref}>
              <Doodle id="pronoun-we" size={64} />
              <strong>Grammar</strong>
              <span className="muted">{grammarTopics.length} interactive subsections</span>
            </a>
          </li>
        </ul>
      </section>

      <section className="interactive">
        <h2 className="section-title">Interactive learning</h2>
        <ul className="tiles">
          <li>
            <a className="tile" href={familyPortraitHref}>
              <Doodle id="family" size={64} />
              <strong>Family portrait</strong>
              <span className="muted">A family photo, labelled</span>
            </a>
          </li>
          <li>
            <a className="tile" href={bodyHref}>
              <Doodle id={getSection('body')?.cover || 'hand'} size={64} />
              <strong>Parts of the body</strong>
              <span className="muted">20 labelled parts</span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
