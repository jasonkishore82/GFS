import { useEffect, useState } from 'react';
import { assessments, examKey, topicTests } from '../data/lessons.js';
import { getDay } from '../data/index.js';
import { assessmentTestHref, dayHref, examHref, sectionHref, topicExamHref, topicTestHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import LanguagePill from '../components/LanguagePill.jsx';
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

function TestCard({ test, badge, subtitle, reviewHref, quizHref, examHrefFor, isNext, done }) {
  const quiz = done[test.id];
  const exam = done[examKey(test.id)];
  const total = test.items.length;
  const scoreOf = (r) => `${Math.round(r.score * total)} / ${total}`;
  return (
    <li className={`test${isNext && !quiz && !exam ? ' is-next' : ''}`}>
      <div className="test__badge" aria-hidden="true">
        {badge}
      </div>
      <div className="test__text">
        <strong>{test.unit.title}</strong>
        <span className="muted">{subtitle}</span>
        <a className="link test__list" href={reviewHref}>
          Review the words
        </a>
      </div>
      <div className="test__modes">
        <a className={`mode${quiz ? ' is-done' : ''}`} href={quizHref}>
          <span className="mode__name">Quiz</span>
          <span className="mode__what">Pick the answer</span>
          <span className={`mode__score${quiz && quiz.score >= 0.8 ? ' is-good' : ''}`}>{quiz ? scoreOf(quiz) : 'Start'}</span>
        </a>
        <a className={`mode${exam ? ' is-done' : ''}`} href={examHrefFor}>
          <span className="mode__name">Exam</span>
          <span className="mode__what">Type the answer</span>
          <span className={`mode__score${exam && exam.score >= 0.8 ? ' is-good' : ''}`}>{exam ? scoreOf(exam) : 'Start'}</span>
        </a>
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

      <div className="viewswitch" role="tablist" aria-label="Assessments by">
        <button type="button" role="tab" aria-selected={view === 'day'} onClick={() => setView('day')}>
          <strong>By day</strong>
          <span>{assessments.length} assessments</span>
        </button>
        <button type="button" role="tab" aria-selected={view === 'topic'} onClick={() => setView('topic')}>
          <strong>By topic</strong>
          <span>{topicTests.length} topics</span>
        </button>
      </div>

      <ul className="tests">
        {view === 'day'
          ? assessments.map((a) => {
              const day = getDay(a.unit.day);
              return (
                <TestCard
                  key={a.id}
                  test={a}
                  badge={a.unit.day}
                  subtitle={`Day ${day.day} words · ${a.items.length} questions`}
                  reviewHref={dayHref(day.day)}
                  quizHref={assessmentTestHref(a.unit.day)}
                  examHrefFor={examHref(a.unit.day)}
                  isNext={a.id === next.id}
                  done={done}
                />
              );
            })
          : topicTests.map((t) => (
              <TestCard
                key={t.id}
                test={t}
                badge={t.unit.cover ? <Doodle id={t.unit.cover} size={40} /> : t.unit.title[0]}
                subtitle={
                  t.items.length < t.total
                    ? `${t.items.length} of ${t.total} words, a new mix each time`
                    : `${t.items.length} questions`
                }
                reviewHref={sectionHref(t.unit.topic)}
                quizHref={topicTestHref(t.unit.topic)}
                examHrefFor={topicExamHref(t.unit.topic)}
                isNext={t.id === next.id}
                done={done}
              />
            ))}
      </ul>
    </main>
  );
}
