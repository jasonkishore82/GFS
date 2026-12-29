import { useEffect } from 'react';
import { days } from '../data/index.js';
import { examKey } from '../data/lessons.js';
import { assessmentTestHref, dayHref } from '../lib/router.js';
import { useLanguage } from '../lib/language.jsx';
import { plateOfDay } from '../lib/plates.js';
import { useProgress } from '../lib/progress.js';
import Doodle from '../components/Doodle.jsx';
import LanguagePill from '../components/LanguagePill.jsx';

// The days, newest first: each opens its full word list, or a quiz on its words.
export default function Routine() {
  const { done } = useProgress();
  const { language } = useLanguage();
  useEffect(() => {
    document.title = 'Routine · GFS';
  }, []);

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Routine</h1>
          <p className="muted">Twenty new words every day, plus ten numbers. The newest day is first.</p>
        </div>
        <LanguagePill />
      </header>

      <ol className="days" reversed>
        {[...days].reverse().map((d) => {
          const quiz = done[`a-${d.day}`];
          const exam = done[examKey(`a-${d.day}`)];
          const best = Math.max(quiz?.best ?? quiz?.score ?? -1, exam?.best ?? exam?.score ?? -1);
          return (
            <li key={d.day} className="dayitem" data-plate={plateOfDay(d.day)}>
              <a className="dayitem__main" href={dayHref(d.day)}>
                <span className="plate dayitem__art" aria-hidden="true">
                  {d.words
                    .filter((w) => w.icon)
                    .slice(0, 3)
                    .map((w, i) => (
                      <Doodle key={w.icon} id={w.icon} size={46} index={i} />
                    ))}
                </span>
                <span className="dayitem__text">
                  <strong>Day {d.day}</strong>
                  <span lang={language}>
                    {d.words
                      .slice(0, 5)
                      .map((w) => w[language])
                      .join(', ')}
                  </span>
                  <span>
                    {d.words.length} words{d.numbers?.length ? `, ${d.numbers.length} numbers` : ''}
                    {best >= 0 ? `. Best result ${Math.round(best * 100)}%` : ''}
                  </span>
                </span>
              </a>
              <a className="btn btn--ghost dayitem__go" href={assessmentTestHref(d.day)} aria-label={`Quiz on Day ${d.day}`}>
                Quiz
              </a>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
