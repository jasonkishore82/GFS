import { useEffect, useMemo, useState } from 'react';
import { grade1Href } from '../../lib/router.js';
import { localDate } from '../../lib/progress.js';
import { TARGETS } from '../../lib/language.jsx';
import Owl from '../../components/Owl.jsx';
import { formatDate } from '../../data/index.js';
import { PASS, TEST_SIZE, testQuestions, units } from './content.js';
import { BigSay, Choice, Foot, Mark, Pad, Pic, Say, Shell, Tiles } from './ui.jsx';
import { CountPics, GapWord, MixPots } from './Games.jsx';
import { newSeed, saveTest, useGrade, useSaved } from './store.js';
import { hush, say, sayAll } from './voice.js';

// The Grade 1 test. Nothing is marked until the end; answers can be changed on the way,
// and an unfinished test goes on where it was left.
const given = (q, value) => {
  if (value === undefined) return '';
  if (q.kind === 'order') return value.map((t) => q.tiles[t]).join(' ');
  if (q.kind === 'spell') return value.map((t) => q.tiles[t]).join('');
  return value;
};
const complete = (q, value) => {
  if (value === undefined) return false;
  if (q.kind === 'order' || q.kind === 'spell') return value.length === q.tiles.length;
  return value !== '';
};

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
            {TEST_SIZE} questions in {target.english}, four from each unit. {PASS} right is a pass.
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
        const score = questions.filter((q, i) => given(q, answers[i]) === q.answer).length;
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
  const play = () => (q.sayAll ? sayAll(q.sayAll, lang, { gap: 420 }) : q.say && say(q.say, lang));
  useEffect(() => {
    hush();
    play();
    // Only when the question changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);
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
          <button type="button" className="btn g1-btn" disabled={!complete(q, value)} onClick={() => (lastOne ? onFinish(run.answers) : go(at + 1))}>
            {lastOne ? 'Hand in' : 'Next'}
          </button>
        </Foot>
      }
    >
      <div className="g1-paper" key={at}>
        <h2 className="g1-ask">{q.prompt}</h2>
        {(q.say || q.sayAll) && <BigSay onClick={play} />}
        {q.icon && q.kind === 'choice' && (
          <div className="g1-paper__pic">
            <Pic word={{ icon: q.icon }} size={96} />
          </div>
        )}
        {q.text && <p className="g1-paper__text">{q.text}</p>}
        {q.picture && (
          <div className="g1-paper__pic">
            <Pic word={q.picture} size={132} />
            {q.caption && <span>{q.caption}</span>}
          </div>
        )}
        {q.show && (
          <p className="g1-paper__show" lang={lang}>
            {q.unit === 'family' && <span className="g1-article__gap" />} {q.show}
          </p>
        )}
        {q.kind === 'mix' && <MixPots a={q.a} b={q.b} lang={lang} />}
        {q.kind === 'count' && <CountPics icon={q.icon} n={q.n} />}
        {q.kind === 'gap' && <GapWord sound={q.sound} lang={lang} />}
        {q.kind === 'spell' && (
          <p className="g1-spell__article" lang={lang}>
            {q.article}
          </p>
        )}
        {q.options && <Choice options={q.options} lang={lang} as={q.as} picked={value} big={q.options.every((o) => o.text)} onPick={(o) => put(o.key)} />}
        {(q.kind === 'order' || q.kind === 'spell') && <Tiles tiles={q.tiles} placed={value || []} letters={q.kind === 'spell'} lang={lang} onChange={put} />}
        {q.kind === 'pad' && (
          <>
            <output className="g1-sum__out g1-sum__out--alone">{value || ' '}</output>
            <Pad value={value || ''} onChange={put} />
          </>
        )}
      </div>
    </Shell>
  );
}

function readable(q, value, lang) {
  if (value === undefined) return 'nothing';
  if (q.options) {
    const o = q.options.find((x) => x.key === value);
    if (!o) return 'nothing';
    if (o.text) return o.text;
    return q.as === 'english' || q.as === 'picture' ? o.word.en ?? o.word.value : o.word[lang].replace(/\s*\([^)]*\)/g, '');
  }
  return given(q, value);
}

function Result({ lang, target, grade, onAgain }) {
  const { last, passedOn, best } = grade.test;
  const questions = useMemo(() => testQuestions(lang, last.seed), [lang, last.seed]);
  const marked = questions.map((q, i) => ({ q, ok: given(q, last.answers[i]) === q.answer, value: last.answers[i] }));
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
              ? `${target.english}, ${formatDate(last.date)}. You can greet people, name colours, family and body parts, and count to 20.`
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
                    {q.right.en}. You answered {readable(q, value, lang)}.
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
