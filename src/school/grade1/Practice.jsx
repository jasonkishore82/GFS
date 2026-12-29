import { useEffect, useRef, useState } from 'react';
import { grade1Href } from '../../lib/router.js';
import { localDate } from '../../lib/progress.js';
import { COUNTRIES, LETTER, OTHER, TONGUES, actKey, goodForm, heardText, listenRounds, mineRounds, reviewRounds, speakRounds, units } from './content.js';
import { BigSay, Choice, Finish, Foot, Rounds, Say, Shell } from './ui.jsx';
import { Asked } from './Study.jsx';
import { LetterKeys } from './Question.jsx';
import { forget, isDone, newSeed, readGrade, readWeak, saveDone, useSaved } from './store.js';
import { hush, sayAll } from './voice.js';

// ---------- Listen: a short text, heard before it is read ----------

export function Listen(props) {
  const { unit, lang } = props;
  const text = heardText(unit.id);
  return (
    <Rounds
      {...props}
      build={listenRounds(unit.id)}
      prompt="Listen as often as you like"
      finale={
        <section className="g1-heard" aria-label="The text">
          {text.map((l) => (
            <Say key={l.id} text={l[lang]} man={l.voice === 'man'} lang={lang} className="g1-text__line">
              <span>
                <b lang={lang}>{l[lang]}</b>
                <small>{l.en}</small>
              </span>
            </Say>
          ))}
        </section>
      }
    >
      {(r) => <Heard key={r.slot} {...r} text={text} lang={lang} />}
    </Rounds>
  );
}
function Heard({ round, result, answer, text, lang, index }) {
  const [picked, setPicked] = useState(null);
  const [reading, setReading] = useState(false);
  const play = () => sayAll(text.map((l) => ({ text: l[lang], man: l.voice === 'man' })), lang, { gap: 550 });
  // The text starts by itself only with the first question.
  useEffect(() => {
    if (index === 0) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const line = text[round.line];
  return (
    <>
      {reading ? (
        <section className="g1-heard" aria-label="The text">
          {text.map((l) => (
            <p key={l.id} lang={lang}>
              {l[lang]}
            </p>
          ))}
        </section>
      ) : (
        <div className="g1-hearrow">
          <BigSay onClick={play} label="Play the text" />
          <button type="button" className="g1-quiet" onClick={() => setReading(true)}>
            I can't listen now, show the text
          </button>
        </div>
      )}
      <h2 className="g1-ask">{round.ask}</h2>
      <Choice
        options={round.options.map((t) => ({ key: t, text: t }))}
        lang="en"
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          answer(ok, ok ? 'Right' : `It is: ${round.answer}`, `You heard: ${line[lang]} ${line.en}`);
        }}
      />
    </>
  );
}

// ---------- Say it aloud: hear, repeat, compare ----------

const canRecord = () => typeof window !== 'undefined' && Boolean(window.MediaRecorder && navigator.mediaDevices?.getUserMedia);

export function Speak(props) {
  const { unit, lang } = props;
  return (
    <Rounds {...props} build={speakRounds(unit.id)}>
      {(r) => <Aloud key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function Aloud({ round, result, answer, lang, foot }) {
  const [state, setState] = useState('ready'); // ready, recording, done, refused
  const [url, setUrl] = useState(null);
  const recorder = useRef(null);
  const clip = useRef(null);
  const gone = useRef(false);
  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      if (recorder.current?.state === 'recording') recorder.current.stop();
    };
  }, []);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  const start = async () => {
    hush();
    clip.current?.pause();
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState('refused');
      return;
    }
    const free = () => stream.getTracks().forEach((t) => t.stop());
    if (gone.current) {
      free();
      return;
    }
    const parts = [];
    const rec = new MediaRecorder(stream);
    recorder.current = rec;
    rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
    rec.onstop = () => {
      free();
      if (gone.current) return;
      setUrl(URL.createObjectURL(new Blob(parts, { type: rec.mimeType })));
      setState('done');
    };
    rec.start();
    setState('recording');
    // Ten seconds are plenty for one sentence.
    window.setTimeout(() => rec.state === 'recording' && rec.stop(), 10000);
  };
  const stop = () => recorder.current?.state === 'recording' && recorder.current.stop();
  return (
    <div className="g1-aloud">
      <p className="g1-paper__show" lang={lang}>
        {round.text}
      </p>
      <p className="g1-card__en">{round.en}</p>
      <div className="g1-aloud__row">
        <Say text={round.text} lang={lang} className="g1-say">
          <span>Hear it</span>
        </Say>
        {canRecord() && state !== 'refused' && (
          <button type="button" className={`g1-say g1-aloud__rec${state === 'recording' ? ' is-on' : ''}`} onClick={state === 'recording' ? stop : start}>
            <i aria-hidden="true" />
            <span>{state === 'recording' ? 'Stop' : state === 'done' ? 'Record again' : 'Record yourself'}</span>
          </button>
        )}
      </div>
      {url && <audio ref={clip} src={url} controls aria-label="Your recording" />}
      <p className="g1-small" role="status">
        {state === 'refused'
          ? 'The microphone is off for this page. Say it aloud anyway, then listen again and compare.'
          : canRecord()
            ? 'Say it, then compare. Your recording is not saved or sent anywhere.'
            : 'Hear it, say it aloud, then listen again and compare.'}
      </p>
      {foot(
        <div className="g1-aloud__say">
          <button type="button" className="btn btn--ghost g1-btn" onClick={() => answer(false, 'Good to know', 'It stays red, so you can come back to it.')}>
            Not yet
          </button>
          <button type="button" className="btn g1-btn" onClick={() => answer(true, 'Well said', result ? null : round.en)}>
            I can say it
          </button>
        </div>,
      )}
    </div>
  );
}

// ---------- Now you: a form, then the learner's own introduction ----------

const EMPTY = { name: '', age: '', city: '', country: '', tongues: [] };
export function Mine(props) {
  const { unit, act, lang } = props;
  const key = actKey(unit, act);
  const [form, setForm] = useSaved(lang, `${key}-form`, () => ({ ...EMPTY, done: false }));
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  if (form.done && goodForm(form)) {
    const lines = mineRounds(form)(lang).map((r) => r.review);
    return (
      <Rounds
        {...props}
        build={mineRounds(form)}
        extra={
          <button
            type="button"
            className="g1-quiet"
            onClick={() => {
              forget(lang, key);
              setForm((f) => ({ ...f, done: false }));
            }}
          >
            Change the form
          </button>
        }
        finale={
          <section className="g1-heard" aria-label="Your introduction">
            <BigSay onClick={() => sayAll(lines.map((l) => l.text), lang)} label="Hear your introduction" />
            {lines.map((l) => (
              <p key={l.text} lang={lang}>
                <b>{l.text}</b>
              </p>
            ))}
          </section>
        }
      >
        {(r) => <Asked key={r.slot} {...r} lang={lang} />}
      </Rounds>
    );
  }
  const target = { de: 'German', fr: 'French', es: 'Spanish' }[lang];
  const sample = { de: ['aus Georgien', 'Georgisch'], fr: ['de Géorgie', 'géorgien'], es: ['de Georgia', 'georgiano'] }[lang];
  const tongue = (i, v) => set('tongues', [0, 1].map((k) => (k === i ? v : form.tongues[k])).filter((t, k, all) => t && all.indexOf(t) === k));
  const ready = goodForm(form);
  return (
    <Shell
      back={grade1Href(lang, unit.id)}
      backTo={unit.title}
      title={act.title}
      lang={lang}
      note="your form"
      progress={0}
      footer={
        <Foot>
          <p className="g1-foot__hint">{ready ? 'Next, you write it as sentences' : 'Fill in every line'}</p>
          <button
            type="button"
            className="btn g1-btn"
            disabled={!ready}
            onClick={() => {
              forget(lang, key);
              setForm((f) => ({ ...f, name: f.name.trim(), city: f.city.trim(), done: true }));
            }}
          >
            Next
          </button>
        </Foot>
      }
    >
      <h2 className="g1-ask">Fill in the form about you</h2>
      <form className="g1-form" onSubmit={(e) => e.preventDefault()}>
        <label>
          <span>First name</span>
          <input type="text" value={form.name} maxLength={30} autoComplete="off" onChange={(e) => set('name', e.target.value)} />
        </label>
        <label>
          <span>Age</span>
          <input type="text" inputMode="numeric" value={form.age} maxLength={3} autoComplete="off" onChange={(e) => set('age', e.target.value.replace(/\D/g, ''))} />
        </label>
        <label>
          <span>Town or city</span>
          <input type="text" value={form.city} maxLength={40} autoComplete="off" onChange={(e) => set('city', e.target.value)} />
        </label>
        <label>
          <span>Country you come from</span>
          <select value={form.country} onChange={(e) => set('country', e.target.value)}>
            <option value="">Choose</option>
            {COUNTRIES.map((x) => (
              <option key={x.en} value={x.en}>
                {x.en}
              </option>
            ))}
            <option value={OTHER}>Not on this list</option>
          </select>
        </label>
        {form.country === OTHER && (
          <label>
            <span>
              Your country in {target}, such as <i lang={lang}>{sample[0]}</i>
            </span>
            <input type="text" lang={lang} value={form.countryOwn || ''} maxLength={50} autoComplete="off" onChange={(e) => set('countryOwn', e.target.value)} />
          </label>
        )}
        {[0, 1].map((i) => (
          <label key={i}>
            <span>{i ? 'A second language, if you have one' : 'A language you speak'}</span>
            <select value={form.tongues[i] || ''} disabled={i === 1 && !form.tongues[0]} onChange={(e) => tongue(i, e.target.value)}>
              <option value="">{i ? 'None' : 'Choose'}</option>
              {TONGUES.map((t) => (
                <option key={t.en} value={t.en}>
                  {t.en}
                </option>
              ))}
              <option value={OTHER}>Not on this list</option>
            </select>
          </label>
        ))}
        {form.tongues.includes(OTHER) && (
          <label>
            <span>
              That language in {target}, such as <i lang={lang}>{sample[1]}</i>
            </span>
            <input type="text" lang={lang} value={form.tongueOwn || ''} maxLength={40} autoComplete="off" onChange={(e) => set('tongueOwn', e.target.value)} />
          </label>
        )}
        <p className="g1-small">This stays on your device. You can use a made-up name.</p>
      </form>
    </Shell>
  );
}

// ---------- A message of your own ----------

export function Letter({ unit, act, lang }) {
  const key = actKey(unit, act);
  const [run, setRun] = useSaved(lang, key, () => ({ seen: {}, text: '', finished: false }));
  const { parts } = LETTER[lang];
  const field = useRef(null);
  const has = parts.map(([, find]) => find.test(run.text));
  const n = has.filter(Boolean).length;
  const write = (text) => setRun((r) => ({ ...r, text, seen: { 0: true }, finished: false }));
  if (run.finished) {
    return (
      <Finish
        unit={unit}
        act={act}
        lang={lang}
        right={parts.length}
        total={parts.length}
        line="All four parts are there. Compare your message with this one, and change yours if you like."
        finale={
          <section className="g1-heard" aria-label="Two messages">
            <BigSay onClick={() => sayAll(parts.map((p) => p[2]), lang)} label="Hear the example" />
            <p lang={lang}>
              <b>{parts.map((p) => p[2]).join(' ')}</b>
            </p>
            <h2>Your message</h2>
            <p lang={lang} className="g1-letter__mine">
              {run.text}
            </p>
            <button type="button" className="g1-quiet" onClick={() => setRun((r) => ({ ...r, finished: false }))}>
              Change my message
            </button>
          </section>
        }
        onAgain={() => setRun({ seen: {}, text: '', finished: false })}
      />
    );
  }
  return (
    <Shell
      back={grade1Href(lang, unit.id)}
      backTo={unit.title}
      title={act.title}
      lang={lang}
      note={`${n} of ${parts.length} parts`}
      progress={n / parts.length}
      footer={
        <Foot>
          <p className="g1-foot__hint">{n === parts.length ? 'Everything is there' : 'The list ticks itself off as you write'}</p>
          <button
            type="button"
            className="btn g1-btn"
            disabled={n < parts.length}
            onClick={() => {
              saveDone(lang, key, n, parts.length);
              setRun((r) => ({ ...r, finished: true }));
            }}
          >
            Finish
          </button>
        </Foot>
      }
    >
      <h2 className="g1-ask">Leo wants to know about your family. Write him three or four sentences.</h2>
      <textarea ref={field} className="g1-letter" rows={5} lang={lang} value={run.text} maxLength={600} aria-label="Your message" spellCheck={false} autoCapitalize="sentences" onChange={(e) => write(e.target.value)} />
      <LetterKeys field={field} value={run.text} put={write} lang={lang} />
      <ul className="g1-letter__list">
        {parts.map(([label], i) => (
          <li key={label} className={has[i] ? 'is-done' : ''}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              {has[i] && <path d="M2.5 6.5 5 9 9.5 3.5" />}
            </svg>
            <span>
              {label}
              {has[i] && <span className="sr-only">, done</span>}
            </span>
          </li>
        ))}
      </ul>
      <p className="g1-small">This looks for the four parts. It does not check every letter.</p>
    </Shell>
  );
}

// ---------- The daily review ----------

// Not a part of any unit: ten questions a day from everything begun so far.
export const REVIEW = { unit: { id: '', title: 'Grade 1', acts: [] }, act: { id: 'review', type: 'review', title: 'Daily review' } };
REVIEW.unit.acts.push(REVIEW.act);
export const begunUnits = (lang) => {
  const grade = readGrade(lang);
  return units.filter((u) => u.acts.some((a) => isDone(grade, actKey(u, a)))).map((u) => u.id);
};
export const reviewedToday = (lang) => readGrade(lang).done['/review']?.date === localDate();

export function Review({ lang }) {
  // What to ask is settled once a day, so a reload finds the same ten questions.
  const [plan, setPlan] = useSaved(lang, 'review-plan', () => ({ day: '' }));
  const today = localDate();
  const ids = begunUnits(lang);
  useEffect(() => {
    if (plan.day === today) return;
    forget(lang, '/review');
    setPlan({ day: today, ids, weak: readWeak(lang), seed: newSeed() });
  });
  if (plan.day !== today) return null;
  const list = plan.ids.length ? plan.ids : ['greetings'];
  return (
    <Rounds unit={REVIEW.unit} act={REVIEW.act} lang={lang} build={reviewRounds(list, plan.weak)}>
      {(r) => <Asked key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
