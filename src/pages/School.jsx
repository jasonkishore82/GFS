import { useEffect } from 'react';
import Doodle from '../components/Doodle.jsx';
import Owl from '../components/Owl.jsx';
import { stages } from '../data/grades.js';
import { TARGETS, saveSchoolLanguage } from '../lib/language.jsx';
import { gradeHref, homeHref } from '../lib/router.js';

// One language's school: its 12 grades as a register, grouped into Primary, Middle and Senior.
// A grade marked open in grades.js gets a button; the others wait their turn.
const PLATES = { primary: 'sage', middle: 'sky', senior: 'lilac' };

// "Greetings, colours, numbers 1 to 20": the topics read as one line.
const sentence = (topics) => topics.map((t, i) => (i ? t.charAt(0).toLowerCase() + t.slice(1) : t)).join(', ');

function openText(open) {
  if (!open.length) return 'Grade 1 is being built now, and the others follow.';
  const names = open.map((g) => g.n);
  const list = names.length === 1 ? `Grade ${names[0]} is` : `Grades ${names.slice(0, -1).join(', ')} and ${names.at(-1)} are`;
  return `${list} open. The others are still being built.`;
}

export default function School({ lang }) {
  const { english } = TARGETS.find((t) => t.code === lang);
  useEffect(() => {
    document.title = `${english} · GFS School`;
    saveSchoolLanguage(lang);
  }, [english, lang]);
  const open = stages.flatMap((s) => s.grades).filter((g) => g.open);

  return (
    <main className="wrap page school">
      <header className="school__head">
        <div className="school__text">
          <h1>{english} School</h1>
          <p className="muted">
            Twelve grades, from first words (A1) to confident speaking (B2). Each one ends with a test to move up.{' '}
            {openText(open)}
          </p>
        </div>
        <div className="school__owl">
          <Owl size={170} label="" perch={false} />
        </div>
      </header>

      {stages.map((stage) => (
        <section key={stage.id} className="stage" aria-labelledby={`${stage.id}-title`}>
          <header className="stage__head">
            <h2 id={`${stage.id}-title`}>{stage.title}</h2>
            <p>{stage.level}</p>
            <p>
              Grades {stage.grades[0].n} to {stage.grades[stage.grades.length - 1].n}
            </p>
          </header>
          <ul>
            {stage.grades.map((g) => (
              <li key={g.n} className="grade">
                <h3 className="grade__n">
                  <span className="sr-only">Grade </span>
                  {g.n}
                </h3>
                <div className="grade__what">
                  <p>{sentence(g.topics)}.</p>
                  {!g.open && <small className="grade__later">Coming later</small>}
                  {g.open && (
                    <a className="btn" href={gradeHref(lang, g.n)}>
                      Open Grade {g.n}
                    </a>
                  )}
                </div>
                {g.pictures && (
                  <div className="plate grade__pics" data-plate={PLATES[stage.id]} aria-hidden="true">
                    {g.pictures.map((id, i) => (
                      <Doodle key={id} id={id} index={g.n + i * 2} size={52} />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="school__lab">
        Everything already on GFS is in the{' '}
        <a className="link" href={homeHref}>
          Learning Lab
        </a>
        .
      </p>
    </main>
  );
}
