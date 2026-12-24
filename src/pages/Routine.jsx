import { useEffect } from 'react';
import { days } from '../data/index.js';
import { units } from '../data/lessons.js';
import { dayHref, lessonHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import Doodle from '../components/Doodle.jsx';
import LanguagePill from '../components/LanguagePill.jsx';

// The days, in order: each opens its full word list, or its first lesson.
export default function Routine() {
  const { isDone } = useProgress();
  useEffect(() => {
    document.title = 'Routine · GFS';
  }, []);

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Routine</h1>
          <p className="muted">Twenty new words every day, plus ten numbers.</p>
        </div>
        <LanguagePill />
      </header>

      <ul className="days">
        {days.map((d) => {
          const unit = units.find((u) => u.day === d.day);
          const doneCount = unit ? unit.lessons.filter((l) => isDone(l.id)).length : 0;
          return (
            <li key={d.day} className="dayitem">
              <a className="dayitem__main" href={dayHref(d.day)}>
                <span className="dayitem__art" aria-hidden="true">
                  {d.words.slice(0, 3).map((w, i) => (
                    <Doodle key={w.icon || w.en} id={w.icon} size={44} index={i} />
                  ))}
                </span>
                <span className="dayitem__text">
                  <strong>Day {d.day}</strong>
                  <span className="muted">
                    {d.words.length} words{d.numbers?.length ? `, ${d.numbers.length} numbers` : ''}
                    {unit ? ` · ${doneCount} of ${unit.lessons.length} lessons done` : ''}
                  </span>
                </span>
              </a>
              {unit && (
                <a className="btn btn--ghost dayitem__go" href={lessonHref((unit.lessons.find((l) => !isDone(l.id)) || unit.lessons[0]).id)}>
                  Practise
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
