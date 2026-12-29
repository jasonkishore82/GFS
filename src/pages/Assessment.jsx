import { useEffect, useState } from 'react';
import { assessments, examKey, topicTests } from '../data/lessons.js';
import { getDay } from '../data/index.js';
import { assessmentTestHref, dayHref, examHref, sectionHref, topicExamHref, topicTestHref } from '../lib/router.js';
import { plateOfDay, plateOfTopic } from '../lib/plates.js';
import { useProgress } from '../lib/progress.js';
import LanguagePill from '../components/LanguagePill.jsx';
import Tabs from '../components/Tabs.jsx';
import Doodle from '../components/Doodle.jsx';

// Assessments come two ways: one per day, and one per Words topic. Each has a quiz (pick the
// answer) and an exam (type it). Every word is one question, with no teaching first; a topic
// with more than 20 words asks 20 of them. The latest result of each is kept in this browser.
const VIEW_KEY = 'gfs-assessment-view';
function initialView() {
  try {
    return window.localStorage.getItem(VIEW_KEY) === 'topic' ? 'topic' : 'day';
  } catch {
    return 'day';
  }
}

function Mode({ name, what, href, result, total, main }) {
  return (
    <a className={`mode${main ? ' mode--main' : ''}`} href={href}>
      <span className="mode__name">{name}</span>
      {result ? (
        <span className={`mode__score${result.score >= 0.8 ? ' is-good' : ''}`}>
          {Math.round(result.score * total)} of {total}
        </span>
      ) : (
        <span className="mode__what">{what}</span>
      )}
    </a>
  );
}

function TestRow({ test, title, badge, plate, subtitle, reviewHref, quizHref, typedHref, isNext, done }) {
  const quiz = done[test.id];
  const exam = done[examKey(test.id)];
  const total = test.items.length;
  return (
    <li className="test" data-plate={plate}>
      <div className="plate test__badge" aria-hidden="true">
        {badge}
      </div>
      <div className="test__text">
        <strong>{title}</strong>
        <span className="muted">{subtitle}</span>
        <a className="link test__list" href={reviewHref}>
          Review the words
        </a>
      </div>
      <div className="test__modes">
        <Mode name="Quiz" what="Pick the answer" href={quizHref} result={quiz} total={total} main={isNext && !quiz && !exam} />
        <Mode name="Exam" what="Type the answer" href={typedHref} result={exam} total={total} />
      </div>
    </li>
  );
}

export default function Assessment() {
  const { done, isDone } = useProgress();
  const [view, setViewState] = useState(initialView);
  const setView = (v) => {
    setViewState(v);
    try {
      window.localStorage.setItem(VIEW_KEY, v);
    } catch {
      // Not saved; the choice holds for this visit.
    }
  };
  useEffect(() => {
    document.title = 'Assessment · GFS';
  }, []);

  const list = view === 'day' ? assessments : topicTests;
  const next = list.find((a) => !isDone(a.id) && !isDone(examKey(a.id))) || list[list.length - 1];

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Assessment</h1>
          <p className="muted">Test yourself by day or by topic. Pick the answers in the quiz, or type them in the exam.</p>
        </div>
        <LanguagePill />
      </header>

      <Tabs
        label="Assessments by"
        value={view}
        onChange={setView}
        tabs={[
          ['day', 'By day', assessments.length],
          ['topic', 'By topic', topicTests.length],
        ]}
      />

      <ul className="tests">
        {view === 'day'
          ? assessments.map((a) => {
              const day = getDay(a.unit.day);
              return (
                <TestRow
                  key={a.id}
                  test={a}
                  badge={a.unit.day}
                  title={`Day ${day.day}`}
                  plate={plateOfDay(day.day)}
                  subtitle={`${a.items.length} questions`}
                  reviewHref={dayHref(day.day)}
                  quizHref={assessmentTestHref(a.unit.day)}
                  typedHref={examHref(a.unit.day)}
                  isNext={a.id === next.id}
                  done={done}
                />
              );
            })
          : topicTests.map((t) => (
              <TestRow
                key={t.id}
                test={t}
                title={t.unit.title}
                plate={plateOfTopic(t.unit.topic)}
                badge={t.unit.cover ? <Doodle id={t.unit.cover} size={58} /> : '123'}
                subtitle={
                  t.items.length < t.total
                    ? `${t.items.length} of ${t.total} ${t.unit.topic === 'numbers' ? 'numbers' : 'words'}, a new mix each time`
                    : `${t.items.length} questions`
                }
                reviewHref={sectionHref(t.unit.topic)}
                quizHref={topicTestHref(t.unit.topic)}
                typedHref={topicExamHref(t.unit.topic)}
                isNext={t.id === next.id}
                done={done}
              />
            ))}
      </ul>
    </main>
  );
}
