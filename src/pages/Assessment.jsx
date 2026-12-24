import { useEffect } from 'react';
import { assessments } from '../data/lessons.js';
import { formatDate, getDay } from '../data/index.js';
import { assessmentTestHref, dayHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import LanguagePill from '../components/LanguagePill.jsx';

// One assessment per day: every word from that day as a question, with no teaching first.
// The best result is kept in this browser.
export default function Assessment() {
  const { done, isDone } = useProgress();
  useEffect(() => {
    document.title = 'Assessment · GFS';
  }, []);

  const next = assessments.find((a) => !isDone(a.id)) || assessments[assessments.length - 1];

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Assessment</h1>
          <p className="muted">Test yourself on each day's words. Each assessment is one question per word.</p>
        </div>
        <LanguagePill />
      </header>

      <ul className="tests">
        {assessments.map((a) => {
          const day = getDay(a.unit.day);
          const result = done[a.id];
          const right = result ? Math.round(result.score * a.items.length) : null;
          return (
            <li key={a.id} className={`test${a.id === next.id && !result ? ' is-next' : ''}`}>
              <div className="test__badge" aria-hidden="true">
                {a.unit.day}
              </div>
              <div className="test__text">
                <strong>{a.unit.title}</strong>
                <span className="muted">
                  Day {day.day} words, {formatDate(day.date, 'short')} · {a.items.length} questions
                </span>
                <a className="link test__list" href={dayHref(day.day)}>
                  Review the words
                </a>
              </div>
              <div className="test__end">
                {result && (
                  <span className={`test__score${result.score >= 0.8 ? ' is-good' : ''}`}>
                    {right} / {a.items.length}
                  </span>
                )}
                <a className={`btn ${result ? 'btn--ghost' : 'btn--go'}`} href={assessmentTestHref(a.unit.day)}>
                  {result ? 'Try again' : 'Start'}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
