import { useMemo, useState } from 'react';
import { grade1Href } from '../../lib/router.js';
import { localDate } from '../../lib/progress.js';
import { TARGETS } from '../../lib/language.jsx';
import Owl from '../../components/Owl.jsx';
import { formatDate } from '../../data/index.js';
import { EDITION, PASS, TEST_SIZE, WRITTEN, WRITTEN_PASS, answerText, isComplete, isRight, skillOf, testQuestions, units } from './content.js';
import { Foot, Mark, Room, Say, Shell, Steps } from './ui.jsx';
import Question from './Question.jsx';
import { newSeed, saveTest, useGrade, useSaved } from './store.js';
import { hush } from './voice.js';

// The Grade 1 test. Nothing is marked until the end; answers can be changed on the way,
// and an unfinished test goes on where it was left.
export default function Test({ lang }) {
  const grade = useGrade(lang);
  const [saved, setRun, clearRun] = useSaved(lang, 'test', () => ({ seed: 0, at: 0, answers: {} }));
  // A test begun before the questions changed can't go on.
  const run = saved.edition === EDITION ? saved : { seed: 0, at: 0, answers: {} };
  const begin = () => setRun({ seed: newSeed(), edition: EDITION, at: 0, answers: {} });
  const target = TARGETS.find((t) => t.code === lang);
  const last = grade.test?.last;

  if (!run.seed && last) return <Result lang={lang} target={target} grade={grade} onAgain={begin} />;
  if (!run.seed) {
    return (
      <Room
      lang={lang}
        className="g1-end"
        footer={
          <footer className="g1-foot">
            <div className="g1-foot__in">
              <a className="btn btn--ghost g1-btn" href={grade1Href(lang)}>
                Back to Grade 1
              </a>
              <button type="button" className="btn g1-btn" onClick={begin}>
                Start the test
              </button>
            </div>
          </footer>
        }
      >
        <main className="g1-room__body">
          <Owl size={132} label="" />
          <h1>Grade 1 test</h1>
          <p className="g1-end__line">
            {TEST_SIZE} questions in {target.english}, four from each unit. Some you tap, some you write. For a pass you need {PASS} right, and {WRITTEN_PASS} of the {WRITTEN} written answers among them.
          </p>
          <p className="g1-end__line">Answer them in any order. You see your marks when you hand it in, and until then you can change an answer.</p>
        </main>
      </Room>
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
        // The marks are kept with the result, so it reads the same after the questions change.
        const rows = questions.map((q, i) => ({
          unit: q.unit,
          ok: isRight(q, answers[i], lang),
          text: q.right.text,
          en: q.right.en,
          ask: q.prompt,
          about: q.text || q.caption || (q.show !== q.right.text ? q.show : undefined),
          asked: q.right.asked,
          skill: skillOf(q),
          given: readable(q, answers[i], lang),
        }));
        const written = questions.filter((q, i) => q.kind === 'type' && isRight(q, answers[i], lang)).length;
        saveTest(lang, { score, written, rows, passed: score >= PASS && written >= WRITTEN_PASS, date: localDate() });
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
    setAsk(false);
    setRun((r) => ({ ...r, at: n }));
    window.scrollTo(0, 0);
  };
  const [ask, setAsk] = useState(false);
  const empty = questions.map((x, i) => (isComplete(x, run.answers[i]) ? null : i)).filter((i) => i !== null);
  const lastOne = at === questions.length - 1;
  const handIn = () => (empty.length && !ask ? setAsk(true) : onFinish(run.answers));
  const list = empty.slice(0, 6).map((i) => i + 1);
  return (
    <Shell
      back={grade1Href(lang)}
      backTo="Grade 1"
      title="Grade 1 test"
      lang={lang}
      note={`${unit.title}, ${at + 1} of ${questions.length}`}
      progress={at / questions.length}
      steps={
        <Steps
          items={questions.map((x, i) => ({ label: i + 1, name: `Question ${i + 1}`, state: isComplete(x, run.answers[i]) ? 'answered' : 'open' }))}
          at={at}
          onGo={go}
          label="Questions"
        />
      }
      footer={
        ask && empty.length > 0 ? (
          <footer className="g1-foot">
            <div className="g1-foot__in">
              <div className="g1-foot__text" role="alert">
                <strong>
                  {empty.length} {empty.length === 1 ? 'question is' : 'questions are'} not answered
                </strong>
                <p>
                  {empty.length === 1 ? 'Number' : 'Numbers'} {list.join(', ')}
                  {empty.length > list.length ? ' and more' : ''}
                </p>
              </div>
              <button type="button" className="btn btn--ghost g1-btn" onClick={() => onFinish(run.answers)}>
                Hand in anyway
              </button>
              <button type="button" className="btn g1-btn" onClick={() => go(empty[0])}>
                Go to {empty[0] + 1}
              </button>
            </div>
          </footer>
        ) : (
          <Foot>
            {at > 0 && (
              <button type="button" className="btn btn--ghost g1-btn" onClick={() => go(at - 1)}>
                Previous
              </button>
            )}
            {!lastOne && (
              <button type="button" className={`btn g1-btn${empty.length ? '' : ' btn--ghost'}`} onClick={() => go(at + 1)}>
                {isComplete(q, value) ? 'Next' : 'Skip'}
              </button>
            )}
            {(lastOne || empty.length === 0) && (
              <button type="button" className="btn g1-btn" onClick={handIn}>
                Hand in
              </button>
            )}
          </Foot>
        )
      }
    >
      <Question key={at} q={q} value={value} put={put} lang={lang} onEnter={lastOne ? undefined : () => isComplete(q, value) && go(at + 1)} />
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
    const word = o.word[lang].replace(/\s*\([^)]*\)/g, '');
    return q.as === 'english' || q.as === 'picture' ? `${o.word.en ?? o.word.value}, ${word}` : word;
  }
  return answerText(q, value);
}

function Result({ lang, target, grade, onAgain }) {
  const { last, passedOn, best } = grade.test;
  const marked = last.rows || [];
  // Results from before the written answers counted keep the pass they earned.
  const passed = last.passed ?? last.score >= PASS;
  const short = PASS - last.score;
  const unwritten = last.written === undefined ? 0 : Math.max(0, WRITTEN_PASS - last.written);
  const weak = marked.length ? units.filter((u) => marked.filter((m) => m.unit === u.id && m.ok).length < 2) : [];
  const skills = ['listening', 'reading', 'writing'].map((s) => [s, marked.filter((m) => m.skill === s)]).filter(([, list]) => list.length);
  const wrong = marked.filter((m) => !m.ok);
  return (
    <Room
      lang={lang}
      className="g1-end g1-result"
      footer={
        <footer className="g1-foot">
          <div className="g1-foot__in">
            <button type="button" className="btn btn--ghost g1-btn" onClick={onAgain}>
              Take a new test
            </button>
            <a className="btn g1-btn" href={grade1Href(lang)}>
              Back to Grade 1
            </a>
          </div>
        </footer>
      }
    >
      <main className="g1-room__body">
        <div className={`g1-certificate${passed ? ' is-passed' : ''}`}>
          <div className="g1-end__top">
            <Owl size={120} label="" />
            <Mark right={last.score} total={TEST_SIZE} />
          </div>
          <h1>{passed ? 'Grade 1 passed' : 'Not passed yet'}</h1>
          <p className="g1-end__line">
            {passed
              ? `${target.english}, ${formatDate(last.date)}. You can introduce yourself, talk about your family, manage a first lesson and write short sentences.`
              : `${short > 0 ? `${PASS} right is a pass, so ${short} more will do it.` : 'Your mark is high enough.'}${unwritten ? ` You also need ${unwritten} more written ${unwritten === 1 ? 'answer' : 'answers'} right.` : ''} The list below shows where to look.`}
          </p>
          {weak.length > 0 && (
            <p className="g1-end__line">
              Go over{' '}
              {weak.map((u, i) => (
                <span key={u.id}>
                  {i > 0 && (i === weak.length - 1 ? ' and ' : ', ')}
                  <a className="link" href={grade1Href(lang, u.id)}>
                    {u.title}
                  </a>
                </span>
              ))}{' '}
              again{passed ? ' before Grade 2' : ''}.
            </p>
          )}
          {passedOn && !passed && <p className="g1-end__line">Your earlier pass still counts. Best mark: {best} of {TEST_SIZE}.</p>}
          {skills.length > 0 && (
            <p className="g1-skills">
              {skills.map(([s, list]) => (
                <span key={s}>
                  <b>{s === 'reading' ? 'Reading and grammar' : s === 'listening' ? 'Listening' : 'Writing'}</b> {list.filter((m) => m.ok).length} of {list.length}
                </span>
              ))}
            </p>
          )}
          <ul className="g1-scores">
            {marked.length > 0 && units.map((u) => {
              const mine = marked.filter((m) => m.unit === u.id);
              const n = mine.filter((m) => m.ok).length;
              return (
                <li key={u.id}>
                  <a href={grade1Href(lang, u.id)}>{u.title}</a>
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
        {passed && <Diploma lang={lang} target={target} last={last} />}
        {wrong.length > 0 && (
          <section className="g1-review" aria-labelledby="g1-wrong">
            <h2 id="g1-wrong">Look at {wrong.length === 1 ? 'this one' : 'these'} again</h2>
            <ul>
              {wrong.map((m, i) => (
                <li key={i}>
                  {m.ask && (
                    <span className="g1-review__ask">
                      {m.ask}
                      {m.about && <b> {m.about}</b>}
                    </span>
                  )}
                  <Say text={m.text} lang={lang} className="g1-say g1-say--row">
                    <span lang={lang}>{m.text}</span>
                  </Say>
                  <span>
                    {!m.asked && `${sentence(String(m.en))} `}{m.given === 'nothing' ? 'You left it empty.' : sentence(`You answered ${m.given}`)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </Room>
  );
}

// A certificate to print or keep as a PDF. Printing shows this sheet and nothing else.
function Diploma({ lang, target, last }) {
  const [saved, setSaved] = useSaved(lang, 'certificate', () => ({ name: '' }));
  const name = saved.name.trim();
  return (
    <section className="g1-diploma" aria-labelledby="g1-diploma">
      <div className="g1-diploma__sheet">
        <p>GFS School</p>
        <h2 id="g1-diploma">{target.english}, Grade 1</h2>
        <p>This certificate goes to</p>
        <strong>{name || 'your name'}</strong>
        <p>
          for passing the Grade 1 test with {last.score} of {TEST_SIZE} on {formatDate(last.date)}.
        </p>
        <Owl size={72} label="" />
      </div>
      <div className="g1-diploma__tools">
        <label>
          <span>Name on the certificate</span>
          <input type="text" value={saved.name} maxLength={40} autoComplete="off" onChange={(e) => setSaved({ name: e.target.value })} />
        </label>
        <button type="button" className="btn g1-btn" disabled={!name} onClick={() => window.print()}>
          Print the certificate
        </button>
      </div>
      <p className="g1-small">It is for your own wall, not an official language exam.</p>
    </section>
  );
}
