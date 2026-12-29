import { useEffect } from 'react';
import InkPerson from '../ink/InkPerson.jsx';
import { TARGETS } from '../lib/language.jsx';
import { grade1Href, gradesHref } from '../lib/router.js';
import { pickText } from '../school/grade1/content.js';
import { standing } from '../school/grade1/standing.js';

// The entrance of GFS School: three buttons, one school for each language. The grades, lessons,
// tests and progress behind each are kept apart from the other two.
const DOORS = {
  de: { hello: 'Hallo', person: 'brother', plate: 'butter' },
  fr: { hello: 'Bonjour', person: 'mother', plate: 'sky' },
  es: { hello: 'Hola', person: 'father', plate: 'blush' },
};

function progressText({ done, all, half, test }) {
  if (test?.passedOn) return `Grade 1 passed, ${done} of ${all.length} parts done`;
  if (done) return `Grade 1, ${done} of ${all.length} parts done`;
  return half ? 'Grade 1 started' : 'Not started yet';
}

export default function Schools() {
  useEffect(() => {
    document.title = 'Pick a language · GFS School';
  }, []);
  return (
    <main className="wrap page schools">
      <header className="schools__head">
        <h1>GFS School</h1>
        <p className="muted">Which language would you like to learn? Each one has its own grades, tests and progress.</p>
      </header>
      <ul className="doors">
        {TARGETS.map((t) => {
          const { hello, person, plate } = DOORS[t.code];
          const now = standing(t.code);
          return (
            <li key={t.code}>
              <a className="door" href={gradesHref(t.code)}>
                <span className="door__plate" data-plate={plate} aria-hidden="true">
                  <b lang={t.code}>{hello}</b>
                  <InkPerson id={person} size={150} />
                </span>
                <span className="door__text">
                  <strong>{t.english}</strong>
                  <span lang={t.code}>{t.name}</span>
                  <small>{progressText(now)}</small>
                </span>
              </a>
              {(now.done > 0 || now.half) && now.next && (
                <a className="link door__next" href={grade1Href(t.code, now.next.unit.id, now.next.act.id)}>
                  Continue with {pickText(now.next.act.title, t.code)}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
