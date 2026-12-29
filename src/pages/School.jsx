import { useEffect } from 'react';
import Owl from '../components/Owl.jsx';
import { stages } from '../data/grades.js';
import { homeHref, welcomeHref } from '../lib/router.js';

// GFS School: the 12 grades, grouped into Primary, Middle and Senior. Not built yet.
export default function School() {
  useEffect(() => {
    document.title = 'GFS School · GFS';
  }, []);

  return (
    <main className="wrap page school">
      <a className="link back" href={welcomeHref}>
        ← Welcome
      </a>
      <div className="school__head">
        <Owl size={88} label="" />
        <div>
          <h1>GFS School</h1>
          <p className="muted">
            12 grades that follow the language levels, from first words (A1) to confident speaking (B2). Each
            grade ends with an assessment to move up. The school is being built now.
          </p>
        </div>
      </div>

      {stages.map((stage) => (
        <section key={stage.id} className="school__stage" aria-labelledby={`${stage.id}-title`}>
          <header className={`unit__banner unit__banner--${stage.colour}`}>
            <div>
              <p className="unit__kicker">{stage.level}</p>
              <h2 id={`${stage.id}-title`}>{stage.title}</h2>
              <p className="unit__sub">
                Grades {stage.grades[0].n} to {stage.grades[stage.grades.length - 1].n}
              </p>
            </div>
          </header>
          <ul className="grades">
            {stage.grades.map((g) => (
              <li key={g.n} className="grade">
                <div className="grade__top">
                  <strong>Grade {g.n}</strong>
                  <span className="grade__soon">Coming soon</span>
                </div>
                <p className="muted">{g.topics.join(' · ')}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="school__lab">
        Until then, everything on GFS today is in the{' '}
        <a className="link" href={homeHref}>
          Learning Lab
        </a>
        .
      </p>
    </main>
  );
}
