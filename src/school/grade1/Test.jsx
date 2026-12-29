import { useMemo } from 'react';
import { grade1Href } from '../../lib/router.js';
import { localDate } from '../../lib/progress.js';
import { TARGETS } from '../../lib/language.jsx';
import Owl from '../../components/Owl.jsx';
import { formatDate } from '../../data/index.js';
import { PASS, TEST_SIZE, answerText, isComplete, isRight, testQuestions, units } from './content.js';
import { Foot, Mark, Say, Shell } from './ui.jsx';
import Question from './Question.jsx';
import { newSeed, saveTest, useGrade, useSaved } from './store.js';
import { hush } from './voice.js';

// The Grade 1 test. Nothing is marked until the end; answers can be changed on the way,
// and an unfinished test goes on where it was left.
export default function Test({ lang }) {
  const grade = useGrade(lang);
  const [run, setRun, clearRun] = useSaved(lang, 'test', () => ({ seed: 0, at: 0, answers: {} }));
  const target = TARGETS.find((t) => t.code === lang);
  const last = grade.test?.last;

  if (!run.seed && last) return <Result lang={lang} target={target} grade={grade} onAgain={() => setRun({ seed: newSeed(), at: 0, answers: {} })} />;
  if (!run.seed) {
    return (
      <main className="g1-room g1-end">
        <div className="g1-room__body">
          <Owl size={132} label="" />
          <h1>Grade 1 test</h1>
          <p className="g1-end__line">
            {TEST_SIZE} questions in {target.english}, four from each unit. Some you tap, some you write. {PASS} right is a pass.
          </p>
          <p className="g1-end__line">You see your marks at the end. Until then you can go back and change an answer.</p>
        </div>
        <footer className="g1-foot">
          <div className="g1-foot__in">
            <a className="btn btn--ghost g1-btn" href={grade1Href()}>
              Not yet
            </a>
            <button type="button" className="btn g1-btn" onClick={() => setRun({ seed: newSeed(), at: 0, answers: {} })}>
              Start the test
            </button>
          </div>
        </footer>
      </main>
    );
  }
  return (
    <Paper
      key={run.seed}
      lang={lang}
      run={run}
      setRun={setRun}
      onFinish={(answers) => {
        hush();
        const questions = testQuestions(lang, run.seed);
        const score = questions.filter((q, i) => isRight(q, answers[i], lang)).length;
        saveTest(lang, { seed: run.seed, answers, score, date: localDate() }, PASS);
        clearRun({ seed: 0, at: 0, answers: {} });
        window.scrollTo(0, 0);
      }}
    />
  );
}

function Paper({ lang, run, setRun, onFinish }) {
  const questions = useMemo(() => testQuestions(lang, run.seed), [lang, run.seed]);
  const at = Math.min(run.at, questions.length - 1);
  const q = questions[at];
  const value = run.answers[at];
  const unit = units.find((u) => u.id === q.unit);
  const put = (v) => setRun((r) => ({ ...r, answers: { ...r.answers, [at]: v } }));
  const go = (n) => {
    setRun((r) => ({ ...r, at: n }));
    window.scrollTo(0, 0);
  };
  const lastOne = at === questions.length - 1;
  return (
    <Shell
      back={grade1Href()}
      title={unit.title}
      lang={lang}
      note={`${at + 1} of ${questions.length}`}
      progress={at / questions.length}
      footer={
        <Foot>
          {at > 0 && (
            <button type="button" className="btn btn--ghost g1-btn" onClick={() => go(at - 1)}>
              Back
            </button>
          )}
          <button type="button" className="btn g1-btn" disabled={!isComplete(q, value)} onClick={() => (lastOne ? onFinish(run.answers) : go(at + 1))}>
            {lastOne ? 'Hand in' : 'Next'}
          </button>
        </Foot>
      }
    >
      <Question key={at} q={q} value={value} put={put} lang={lang} />
    </Shell>
  );
}

const sentence = (t) => (/[.!?]$/.test(t) ? t : `${t}.`);

function readable(q, value, lang) {
  if (value === undefined) return 'nothing';
  if (q.options) {
    const o = q.options.find((x) => x.key === value);
    if (!o) return 'nothing';
    if (o.text) return o.text;
    return q.as === 'english' || q.as === 'picture' ? o.word.en ?? o.word.value : o.word[lang].replace(/\s*\([^)]*\)/g, '');
  }
  return answerText(q, value);
}

function Result({ lang, target, grade, onAgain }) {
  const { last, passedOn, best } = grade.test;
  const questions = useMemo(() => testQuestions(lang, last.seed), [lang, last.seed]);
  const marked = questions.map((q, i) => ({ q, ok: isRight(q, last.answers[i], lang), value: last.answers[i] }));
  const passed = last.score >= PASS;
  const wrong = marked.filter((m) => !m.ok);
  return (
    <main className="g1-room g1-end g1-result">
      <div className="g1-room__body">
        <div className={`g1-certificate${passed ? ' is-passed' : ''}`}>
          <div className="g1-end__top">
            <Owl size={120} label="" />
            <Mark right={last.score} total={TEST_SIZE} />
          </div>
          <h1>{passed ? 'Grade 1 passed' : 'Not passed yet'}</h1>
          <p className="g1-end__line">
            {passed
              ? `${target.english}, ${formatDate(last.date)}. You can introduce yourself, talk about your family, manage a first lesson and write short sentences.`
              : `${PASS} right is a pass, so ${PASS - last.score} more will do it. The list below shows where they are.`}
          </p>
          {passedOn && !passed && <p className="g1-end__line">Your earlier pass still counts. Best mark: {best} of {TEST_SIZE}.</p>}
          <ul className="g1-scores">
            {units.map((u) => {
              const mine = marked.filter((m) => m.q.unit === u.id);
              const n = mine.filter((m) => m.ok).length;
              return (
                <li key={u.id}>
                  <a href={grade1Href(u.id)}>{u.title}</a>
                  <span className="g1-scores__dots" aria-hidden="true">
                    {mine.map((m, i) => (
                      <i key={i} className={i < n ? 'is-on' : ''} />
                    ))}
                  </span>
                  <span>
                    {n} of {mine.length}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        {wrong.length > 0 && (
          <section className="g1-review" aria-labelledby="g1-wrong">
            <h2 id="g1-wrong">Look at {wrong.length === 1 ? 'this one' : 'these'} again</h2>
            <ul>
              {wrong.map(({ q, value }, i) => (
                <li key={i}>
                  <Say text={q.right.text} lang={lang} className="g1-say g1-say--row">
                    <span lang={lang}>{q.right.text}</span>
                  </Say>
                  <span>
                    {sentence(q.right.en)} {sentence(`You answered ${readable(q, value, lang)}`)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <footer className="g1-foot">
        <div className="g1-foot__in">
          <button type="button" className="btn btn--ghost g1-btn" onClick={onAgain}>
            Take a new test
          </button>
          <a className="btn g1-btn" href={grade1Href()}>
            Back to Grade 1
          </a>
        </div>
      </footer>
    </main>
  );
}
