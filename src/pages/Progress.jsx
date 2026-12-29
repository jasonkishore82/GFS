import { useEffect, useState } from 'react';
import { allLessons, assessments, examKey, topicTests } from '../data/lessons.js';
import { assessmentHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import LanguagePill from '../components/LanguagePill.jsx';
import Tabs from '../components/Tabs.jsx';

// Results of the quizzes and exams, by day and by topic. Words practised also counts any
// lessons finished on the Learn path.
const percent = (r) => `${Math.round(r.score * 100)}%`;

export default function Progress() {
  const { done, streak } = useProgress();
  const [view, setView] = useState('day');
  useEffect(() => {
    document.title = 'Progress · GFS';
  }, []);

  const tests = [...assessments, ...topicTests];
  const results = tests.flatMap((t) => [done[t.id], done[examKey(t.id)]].filter(Boolean));
  const practised = new Set(
    [...tests.filter((t) => done[t.id] || done[examKey(t.id)]), ...allLessons.filter((l) => done[l.id])].flatMap((l) =>
      l.items.map((i) => i.en),
    ),
  );
  const scores = results.map((r) => r.score).filter((s) => typeof s === 'number');
  const average = scores.length ? `${Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100)}%` : '–';
  const list = view === 'day' ? assessments : topicTests;

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Progress</h1>
          <p className="muted">Kept for each language on its own, in this browser only.</p>
        </div>
        <LanguagePill />
      </header>

      <dl className="stats">
        <div>
          <dt>{streak === 1 ? 'day in a row' : 'days in a row'}</dt>
          <dd>{streak}</dd>
        </div>
        <div>
          <dt>{results.length === 1 ? 'test taken' : 'tests taken'}</dt>
          <dd>{results.length}</dd>
        </div>
        <div>
          <dt>words practised</dt>
          <dd>{practised.size}</dd>
        </div>
        <div>
          <dt>average score</dt>
          <dd>{average}</dd>
        </div>
      </dl>

      {results.length === 0 && (
        <p>
          Take a quiz or an exam in{' '}
          <a className="link" href={assessmentHref}>
            Assessment
          </a>{' '}
          and your result shows up here.
        </p>
      )}

      <section aria-label="Results">
        <Tabs
          label="Results by"
          value={view}
          onChange={setView}
          tabs={[
            ['day', 'By day'],
            ['topic', 'By topic'],
          ]}
        />
        <table className="results">
          <thead>
            <tr>
              <th scope="col">{view === 'day' ? 'Day' : 'Topic'}</th>
              <th scope="col">Quiz</th>
              <th scope="col">Exam</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t) => (
              <tr key={t.id}>
                <th scope="row">{view === 'day' ? `Day ${t.unit.day}` : t.unit.title}</th>
                {[done[t.id], done[examKey(t.id)]].map((r, i) => (
                  <td key={i} className={r ? (r.score >= 0.8 ? 'is-good' : undefined) : 'is-none'}>
                    {r ? percent(r) : 'Not yet'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
