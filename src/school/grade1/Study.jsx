import { useState } from 'react';
import { answerText, checkRounds, isComplete, isRight, judge, pageRounds, readRounds, readText, whyWrong, writeRounds } from './content.js';
import { Choice, Rounds, Say, InLanguage } from './ui.jsx';
import Question from './Question.jsx';
import { say } from './voice.js';

// ---------- How it works: a short explanation, examples to hear, one question ----------

export function Explain(props) {
  const { unit, lang } = props;
  return (
    <Rounds {...props} build={pageRounds(unit.id)} prompt="Read, listen, then answer">
      {(r) => <Page key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function Page({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  const { page } = round;
  return (
    <article className="g1-lesson">
      <h2>{page.title}</h2>
      <p>{page.text}</p>
      <ul className="g1-lesson__examples">
        {page.rows.map((row) => (
          <li key={row[lang]}>
            <Say text={row[lang]} lang={lang} className="g1-example">
              <span>
                <b lang={lang}>{row[lang]}</b>
                <small>{row.en}</small>
              </span>
            </Say>
          </li>
        ))}
      </ul>
      <section className="g1-lesson__try">
        <h3>{page.ask}</h3>
        <Choice
          options={round.options.map((t) => ({ key: t, text: t }))}
          lang={lang}
          picked={picked}
          answers={result ? [page.answer] : undefined}
          onPick={(o) => {
            setPicked(o.key);
            const ok = o.key === page.answer;
            answer(ok, ok ? 'Right' : `It is ${page.answer}`, page.why);
          }}
        />
      </section>
    </article>
  );
}

// ---------- Written classwork and the unit check ----------

export function Write(props) {
  const { unit, lang } = props;
  return (
    <Rounds {...props} build={writeRounds(unit.id)}>
      {(r) => <Asked key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
export function UnitCheck(props) {
  const { unit, lang } = props;
  return (
    <Rounds {...props} build={checkRounds(unit.id)}>
      {(r) => <Asked key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
const sentence = (t) => (/[.!?]$/.test(t) ? t : `${t}.`);
const said = (q, value, lang) => {
  const o = q.options?.find((x) => x.key === value);
  if (!o) return answerText(q, value);
  if (o.text) return o.text;
  const word = `${o.word[lang] || ''}`.replace(/\s*\([^)]*\)/g, '');
  // Name what stood on the button first.
  return q.as === 'english' && word ? `${o.word.en ?? o.word.value}, ${word}` : word || o.word.en;
};
export function Asked({ round, result, answer, lang, foot }) {
  const { q } = round;
  const [value, setValue] = useState(undefined);
  const check = () => {
    if (result || !isComplete(q, value)) return;
    const ok = isRight(q, value, lang);
    const heard = q.speak || (!q.long && !q.sayAll && q.right.text);
    if (heard) say(heard, lang);
    if (q.kind === 'type') {
      const { note, hint } = judge(value, q.answers, lang);
      const why = hint || q.nope?.find((x) => judge(value, [x.text], lang).ok)?.why || whyWrong(value, q.answers, lang);
      answer(ok, ok ? 'Right' : `It is ${q.answer}`, ok ? note || (q.mode === 'type' ? null : `${q.right.text} ${q.right.en}`) : `${sentence(`You wrote ${value.trim()}`)}${why ? ` ${why}` : ''}${q.mode === 'gap' ? ` ${q.right.text}` : q.mode === 'hear' ? ` It means: ${q.right.en}` : ''}`);
      return;
    }
    answer(ok, ok ? 'Right' : `It is ${q.right.text}`, q.why || (ok ? null : sentence(`You answered ${said(q, value, lang)}`)));
  };
  return (
    <>
      <Question q={q} value={value} put={(v) => !result && setValue(v)} lang={lang} result={result} onEnter={check} />
      {foot(
        <button type="button" className="btn g1-btn" disabled={!isComplete(q, value)} onClick={check}>
          Check
        </button>,
      )}
    </>
  );
}

// ---------- Reading: a short text, then statements that are true or false ----------

export function Read(props) {
  const { unit, lang } = props;
  const [english, setEnglish] = useState(false);
  return (
    <Rounds {...props} build={readRounds(unit.id)} prompt="True or false?">
      {(r) => <Statement key={r.slot} {...r} unit={unit} lang={lang} english={english} setEnglish={setEnglish} />}
    </Rounds>
  );
}
function Statement({ round, result, answer, unit, lang, english, setEnglish }) {
  const [picked, setPicked] = useState(null);
  return (
    <>
      <div className="g1-text">
        {readText(unit.id).map((row, i) => (
          <Say key={row.id} text={row[lang]} lang={lang} className={`g1-text__line${result && i === round.line ? ' is-proof' : ''}`}>
            <span>
              <b lang={lang}>{row[lang]}</b>
              {(english || (result && i === round.line)) && <small>{row.en}</small>}
            </span>
          </Say>
        ))}
        <button type="button" className="g1-quiet" aria-pressed={english} onClick={() => setEnglish(!english)}>
          {english ? 'Hide the English' : 'Show the English'}
        </button>
      </div>
      <InLanguage said={round.said} en={round.text} lang={lang} open={english || Boolean(result)} />
      <Choice
        big
        options={[
          { key: 'true', text: 'True' },
          { key: 'false', text: 'False' },
        ]}
        picked={picked}
        answers={result ? [String(round.truth)] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === String(round.truth);
          answer(ok, ok ? 'Right' : `That is ${round.truth}`, 'The marked line says so.');
        }}
      />
    </>
  );
}
