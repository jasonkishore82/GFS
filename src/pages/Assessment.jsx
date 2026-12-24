import { useEffect } from 'react';
import { assessments } from '../data/lessons.js';
import { getDay } from '../data/index.js';
import { assessmentTestHref, dayHref, examHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import LanguagePill from '../components/LanguagePill.jsx';

// One assessment per day, in two forms: a quiz (pick the answer) and an exam (type it).
// Every word from that day is one question, with no teaching first. The latest result of
// each is kept in this browser.
export default function Assessment() {
  const { done, isDone } = useProgress();
  useEffect(() => {
    document.title = 'Assessment · GFS';
  }, []);

  const next = assessments.find((a) => !isDone(a.id) && !isDone(`e-${a.unit.day}`)) || assessments[assessments.length - 1];

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Assessment</h1>
          <p className="muted">
            Test yourself on each day's words. Pick the answers in the quiz, or type them in the exam.
          </p>
        </div>
        <LanguagePill />
      </header>

      <ul className="tests">
        {assessments.map((a) => {
          const day = getDay(a.unit.day);
          const quiz = done[a.id];
          const exam = done[`e-${a.unit.day}`];
          const total = a.items.length;
          const scoreOf = (r) => `${Math.round(r.score * total)} / ${total}`;
          const fresh = !quiz && !exam;
          return (
            <li key={a.id} className={`test${a.id === next.id && fresh ? ' is-next' : ''}`}>
              <div className="test__badge" aria-hidden="true">
                {a.unit.day}
              </div>
              <div className="test__text">
                <strong>{a.unit.title}</strong>
                <span className="muted">
                  Day {day.day} words · {total} questions
                </span>
                <a className="link test__list" href={dayHref(day.day)}>
                  Review the words
                </a>
              </div>
              <div className="test__modes">
                <a className={`mode${quiz ? ' is-done' : ''}`} href={assessmentTestHref(a.unit.day)}>
                  <span className="mode__name">Quiz</span>
                  <span className="mode__what">Pick the answer</span>
                  <span className={`mode__score${quiz && quiz.score >= 0.8 ? ' is-good' : ''}`}>
                    {quiz ? scoreOf(quiz) : 'Start'}
                  </span>
                </a>
                <a className={`mode${exam ? ' is-done' : ''}`} href={examHref(a.unit.day)}>
                  <span className="mode__name">Exam</span>
                  <span className="mode__what">Type the answer</span>
                  <span className={`mode__score${exam && exam.score >= 0.8 ? ' is-good' : ''}`}>
                    {exam ? scoreOf(exam) : 'Start'}
                  </span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
