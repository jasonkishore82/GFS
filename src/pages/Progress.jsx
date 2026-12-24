import { useEffect } from 'react';
import { units, allLessons } from '../data/lessons.js';
import { useProgress } from '../lib/progress.js';
import { FlameIcon } from '../components/Icons.jsx';
import LanguagePill from '../components/LanguagePill.jsx';

export default function Progress() {
  const { done, isDone, streak } = useProgress();
  useEffect(() => {
    document.title = 'Progress · GFS';
  }, []);

  const finished = allLessons.filter((l) => isDone(l.id));
  const words = finished.reduce((n, l) => n + l.items.length, 0);
  const scores = finished.map((l) => done[l.id].score).filter((s) => typeof s === 'number');
  const average = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) : null;

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Progress</h1>
          <p className="muted">Kept for each language on its own, in this browser only.</p>
        </div>
        <LanguagePill />
      </header>

      <section className="stats">
        <div className="stat stat--flame">
          <FlameIcon />
          <span className="stat__value">{streak}</span>
          <span className="muted">{streak === 1 ? 'day' : 'days'} in a row</span>
        </div>
        <div className="stat">
          <span className="stat__value">{finished.length}</span>
          <span className="muted">of {allLessons.length} lessons</span>
        </div>
        <div className="stat">
          <span className="stat__value">{words}</span>
          <span className="muted">words and numbers practised</span>
        </div>
        <div className="stat">
          <span className="stat__value">{average === null ? '–' : `${average}%`}</span>
          <span className="muted">right first time</span>
        </div>
      </section>

      <section>
        <h2 className="section-title">Units</h2>
        <ul className="unitbars">
          {units.map((u) => {
            const n = u.lessons.filter((l) => isDone(l.id)).length;
            return (
              <li key={u.id} className="unitbar">
                <span className="unitbar__name">{u.title}</span>
                <span className="meter" aria-hidden="true">
                  <span style={{ width: `${(n / u.lessons.length) * 100}%` }} />
                </span>
                <span className="muted unitbar__count">
                  {n}/{u.lessons.length}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
