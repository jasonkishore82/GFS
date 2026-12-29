import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Doodle from '../../components/Doodle.jsx';
import Owl from '../../components/Owl.jsx';
import { CheckIcon, CloseIcon, SpeakerIcon } from '../../components/Icons.jsx';
import { TARGETS } from '../../lib/language.jsx';
import { isPerson, BODY_MAN } from '../../ink/people.js';
import InkPortrait, { FigurePaused } from '../../ink/InkPortrait.jsx';
import { grade1Href } from '../../lib/router.js';
import { HEX, actKey, pickText, show, sounds, wordOf } from './content.js';
import { say } from './voice.js';
import { newSeed, readGrade, saveDone, useSaved } from './store.js';

// ---------- Pictures ----------

// A paint tin with its colour running over the rim.
export function Pot({ hex, size = 96, open = true }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} className="g1-pot" aria-hidden="true">
      <path d="M18 34 C14 8 82 8 78 34" fill="none" stroke="#262b63" strokeWidth="2.5" />
      <path d="M18 32 H78 V80 C78 86 72 89 48 89 C24 89 18 86 18 80 Z" fill="#c9cdd8" />
      <path d="M60 32 H78 V80 C78 85 73 88 60 88.6 Z" fill="#b3b8c6" />
      <ellipse cx="48" cy="33" rx="30" ry="9" fill="#262b63" />
      {open ? (
        <>
          <ellipse cx="48" cy="33" rx="26.5" ry="6.8" fill={hex} />
          <path
            d="M20 36 C24 42 34 43.5 48 43.5 C62 43.5 72 42 76 36 V52 C76 57 69 57 69 52 C69 48 63 48 63 53 V66 C63 72 55 72 55 66 V56 C55 51 48 51 48 56 V60 C48 65 41 65 41 60 V54 C41 49 34 49 34 54 C34 60 27 60 27 54 C27 50 20 51 20 46 Z"
            fill={hex}
          />
        </>
      ) : (
        <ellipse cx="48" cy="31.5" rx="26.5" ry="6.8" fill="#8f95a8" />
      )}
    </svg>
  );
}

// One part of the body, marked on the same man as the Parts of the body page.
const FRAME = { head: 235, hair: 210, eye: 120, ear: 130, nose: 120, mouth: 120, neck: 170, shoulder: 190, arm: 280, hand: 190, finger: 120, stomach: 260, leg: 280, knee: 200, foot: 170 };
const RING = { head: 62, hair: 30, stomach: 34, leg: 30, arm: 26, neck: 24, shoulder: 26, knee: 24, hand: 24, foot: 26, finger: 13 };
export function BodyPic({ word, size = 120 }) {
  if (!word.point) return null;
  const [x, y] = word.point;
  const span = FRAME[word.en] || 200;
  const z = size / span;
  const full = word.view === 'body';
  // Aim at the point, but stay inside the drawing.
  const cy = full ? y : Math.min(Math.max(y, span / 2), Math.max(250 - span / 2, span / 2));
  const left = size / 2 - (x + (full ? 40 : 0)) * z;
  const top = size / 2 - (cy + (full ? 4 : 0)) * z;
  return (
    <span className="g1-bodypic" style={{ width: size, height: size }} aria-hidden="true">
      <span style={{ position: 'absolute', left: word.en === 'head' ? size / 2 - 120 * z : left, top, width: (full ? 320 : 240) * z }}>
        <FigurePaused.Provider value={true}>
          <InkPortrait body={full ? 'full' : 'bust'} mood="idle" label={false} follow={false} size={1000} style={{ width: '100%' }} {...BODY_MAN} />
        </FigurePaused.Provider>
      </span>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
        <circle
          cx={word.en === 'head' ? size / 2 : size / 2}
          cy={size / 2 + (y - cy) * z}
          r={Math.max(9, (RING[word.en] || 17) * z)}
          fill="none"
          stroke="#262b63"
          strokeWidth={Math.max(2, size / 42)}
          strokeDasharray={`${size / 22} ${size / 26}`}
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Pic({ word, size = 120, animate = false }) {
  if (word.hex) return <Pot hex={word.hex} size={size} />;
  if (word.value !== undefined) return <span className="g1-numeral" style={{ fontSize: size * 0.62 }}>{word.value}</span>;
  if (word.kind === 'body') return <BodyPic word={word} size={size} />;
  if (word.kind === 'sound') return <span className="g1-letters" style={{ fontSize: size * 0.5 }}>{word.letters}</span>;
  if (word.letter) return <span className="g1-letters" style={{ fontSize: size * 0.6 }}>{word.letter}</span>;
  if (word.icon) {
    const group = isPerson(word.icon) && ['family', 'parents'].includes(word.icon);
    return (
      <span className={`g1-doodle${group ? ' g1-doodle--group' : ''}`}>
        <Doodle id={word.icon} size={size} animate={animate} />
      </span>
    );
  }
  return null;
}

// Pictures named in content.js: a drawing id, or "colour:red", "number:12", "body:ear", "letter:A".
export function NamedPic({ name, lang, size }) {
  if (name === 'monster') return <MiniMonster size={size} />;
  const [kind, rest] = name.split(':');
  if (!rest) return <Pic word={{ icon: name }} size={size} />;
  if (kind === 'colour') return <Pot hex={HEX[rest]} size={size} />;
  if (kind === 'number') return <Pic word={{ value: rest }} size={size} />;
  if (kind === 'body') return <BodyPic word={wordOf('body', rest)} size={size} />;
  return <Pic word={{ letter: rest === 'special' ? sounds(lang)[0].letters : rest }} size={size} />;
}

function MiniMonster({ size }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} aria-hidden="true">
      <path d="M26 24 L20 8 L38 18 Z M70 24 L76 8 L58 18 Z" fill="#3f9a58" />
      <path d="M48 14 C76 14 80 38 78 58 C77 76 66 82 48 82 C30 82 19 76 18 58 C16 38 20 14 48 14 Z" fill="#3f9a58" />
      <rect x="30" y="78" width="10" height="13" rx="4" fill="#3f9a58" />
      <rect x="56" y="78" width="10" height="13" rx="4" fill="#3f9a58" />
      {[32, 48, 64].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={i === 1 ? 36 : 42} r="7.5" fill="#fff" />
          <circle cx={x} cy={i === 1 ? 37 : 43} r="3.4" fill="#262b63" />
        </g>
      ))}
      <path d="M32 60 H64 C64 70 56 73 48 73 C40 73 32 70 32 60 Z" fill="#262b63" />
      <path d="M38 60 h7 l-3.5 5 Z M52 60 h7 l-3.5 5 Z" fill="#fff" />
    </svg>
  );
}

// ---------- Small parts ----------

export function Say({ text, lang, children, className = 'g1-say', label, autoFocus }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      className={`${className}${on ? ' is-playing' : ''}`}
      onClick={() => say(text, lang, { onStep: (i) => setOn(i === 0) })}
      aria-label={label}
      autoFocus={autoFocus}
    >
      <SpeakerIcon active={on} />
      {children}
    </button>
  );
}

export function BigSay({ onClick, label = 'Hear it again' }) {
  return (
    <button type="button" className="g1-bigsay" onClick={onClick}>
      <SpeakerIcon active />
      <span>{label}</span>
    </button>
  );
}

// Answers to tap. Each option holds a word or a plain text; `as` says how words are shown.
export function Choice({ options, lang, as = 'word', picked, answers, onPick, big = false }) {
  const done = answers !== undefined;
  const pictures = as === 'picture';
  return (
    <div className={`g1-options${pictures ? ' g1-options--pics' : ''}${big ? ' g1-options--big' : ''}`} data-count={options.length}>
      {options.map((o) => {
        const right = done && answers.includes(o.key);
        const wrong = done && picked === o.key && !right;
        const text = o.text ?? (as === 'english' ? o.word.en ?? String(o.word.value) : o.word && show(o.word, lang));
        return (
          <button
            key={o.key}
            type="button"
            className={`g1-option${picked === o.key ? ' is-picked' : ''}${right ? ' is-right' : ''}${wrong ? ' is-wrong' : ''}`}
            aria-pressed={picked === o.key}
            aria-label={pictures ? o.word.en ?? String(o.word.value) : undefined}
            disabled={done}
            lang={as === 'english' || pictures ? 'en' : lang}
            onClick={() => onPick(o)}
          >
            {pictures ? <Pic word={o.word} size={84} /> : <span>{text}</span>}
          </button>
        );
      })}
    </div>
  );
}

// Loose tiles above, the answer line below: tap a tile to place it, tap it again to take it back.
export function Tiles({ tiles, placed, onChange, lang, letters = false, disabled = false, state = '' }) {
  return (
    <div className={`g1-tiles${letters ? ' g1-tiles--letters' : ''}`} lang={lang}>
      <div className={`g1-line ${state}`} aria-label="Your answer" role="group">
        {Array.from({ length: tiles.length }, (_, i) => {
          const t = placed[i];
          if (t === undefined) return letters ? <span key={`s${i}`} className="g1-slot" aria-hidden="true" /> : null;
          return (
            <button key={`p${t}`} type="button" className="g1-tile" disabled={disabled} onClick={() => onChange(placed.filter((x) => x !== t))}>
              {tiles[t]}
            </button>
          );
        })}
      </div>
      <div className="g1-bank" role="group" aria-label={letters ? 'Letters' : 'Words'}>
        {tiles.map((text, t) => (
          <button
            key={t}
            type="button"
            className={`g1-tile${placed.includes(t) ? ' is-used' : ''}`}
            disabled={disabled || placed.includes(t)}
            onClick={() => onChange([...placed, t])}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Pad({ value, onChange, disabled = false }) {
  const put = (d) => value.length < 2 && onChange(value + d);
  useEffect(() => {
    if (disabled) return undefined;
    const onKey = (e) => {
      if (/^\d$/.test(e.key) && value.length < 2) onChange(value + e.key);
      if (e.key === 'Backspace') onChange(value.slice(0, -1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [value, onChange, disabled]);
  return (
    <div className="g1-pad" role="group" aria-label="Number pad">
      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
        <button key={d} type="button" disabled={disabled} onClick={() => put(d)}>
          {d}
        </button>
      ))}
      <button type="button" className="g1-pad__wide" disabled={disabled || !value} onClick={() => onChange(value.slice(0, -1))}>
        Delete
      </button>
      <button type="button" disabled={disabled} onClick={() => put('0')}>
        0
      </button>
    </div>
  );
}

// ---------- The frame around every assignment ----------

export function Shell({ back, title, progress, note, lang, children, footer }) {
  const target = TARGETS.find((t) => t.code === lang);
  const body = useRef(null);
  // The button that led here is gone, so keyboard and screen reader go on at the new question.
  useEffect(() => {
    if (document.activeElement === document.body) body.current?.focus({ preventScroll: true });
  }, [note, progress]);
  return (
    <main className="g1-room">
      <header className="g1-room__head">
        <a className="g1-room__close" href={back} aria-label="Leave. Your place is kept.">
          <CloseIcon />
        </a>
        <div className="g1-room__title">
          <h1>{title}</h1>
          <span>{note ? `${target.english}, ${note}` : target.english}</span>
        </div>
        <div
          className="g1-meter"
          role="progressbar"
          aria-label="Progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <span style={{ width: `${progress * 100}%` }} />
        </div>
      </header>
      <div ref={body} className="g1-room__body" tabIndex={-1}>
        {children}
      </div>
      {footer}
    </main>
  );
}

// The bar at the bottom. result: { ok, title, text } once answered.
export function Foot({ result, onNext, nextLabel = 'Continue', children }) {
  const next = useRef(null);
  useEffect(() => {
    if (result) next.current?.focus({ preventScroll: true });
  }, [result]);
  return (
    <footer className={`g1-foot${result ? (result.ok ? ' is-right' : ' is-wrong') : ''}`}>
      <div className="g1-foot__in">
        <div className="g1-foot__text" aria-live="polite">
          {result && (
            <>
              <strong>{result.title}</strong>
              {result.text && <p>{result.text}</p>}
            </>
          )}
        </div>
        {result ? (
          <button ref={next} type="button" className="btn g1-btn" onClick={onNext}>
            {nextLabel}
          </button>
        ) : (
          children
        )}
      </div>
    </footer>
  );
}

const cap = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
// "Rot means red."
export const means = (word, lang) => `${cap(show(word, lang)).replace(/[.!?\s]+$/, '')} means ${word.value !== undefined ? word.value : lower(word.en)}.`;
const lower = (en) => (/^(I'm|I )/.test(en) ? en : en.charAt(0).toLowerCase() + en.slice(1)).replace(/[.!]$/, '');

// An assignment made of rounds. A round answered wrongly comes back once at the end;
// the mark counts first tries only. A reload goes on at the same round.
export function Rounds({ unit, act, lang, build, children, prompt }) {
  const key = actKey(unit, act);
  const [run, setRun, clearRun] = useSaved(lang, key, () => ({ seed: newSeed(), at: 0, again: [] }));
  const [rounds] = useState(() => build(lang, run.seed));
  const [result, setResult] = useState(null);
  const [end, setEnd] = useState(null);
  const [slot, setSlot] = useState(null);
  const queue = [...rounds.keys(), ...run.again];
  const at = Math.min(run.at, queue.length - 1);
  const index = queue[at];
  const round = rounds[index];

  if (end) return <Finish unit={unit} act={act} lang={lang} {...end} />;

  const answer = (ok, title, text) => {
    if (result) return;
    setResult({ ok, title, text });
    if (!ok && at < rounds.length) setRun((r) => ({ ...r, again: r.again.includes(index) ? r.again : [...r.again, index] }));
  };
  const next = () => {
    setResult(null);
    if (at + 1 < queue.length) {
      setRun((r) => ({ ...r, at: at + 1 }));
      return;
    }
    const right = rounds.length - run.again.length;
    saveDone(lang, key, right, rounds.length);
    clearRun();
    setEnd({ right, total: rounds.length, review: run.again.map((i) => rounds[i].review) });
  };
  const repeat = at >= rounds.length;
  return (
    <Shell
      back={grade1Href(unit.id)}
      title={pickText(act.title, lang)}
      lang={lang}
      note={repeat ? 'once more' : `${at + 1} of ${rounds.length}`}
      progress={at / queue.length}
      footer={
        <Foot result={result} onNext={next}>
          {prompt ? <p className="g1-foot__hint">{prompt}</p> : <div ref={setSlot} className="g1-foot__slot" />}
        </Foot>
      }
    >
      {children({ round, rounds, at, index, result, answer, seen: queue.slice(0, at), pending: queue.slice(at), slot: `${at}`, foot: (button) => slot && !result && createPortal(button, slot) })}
    </Shell>
  );
}

// ---------- The end of an assignment ----------

// A mark in a ring drawn by pen, the way a teacher does.
export function Mark({ right, total, size = 148 }) {
  return (
    <div className="g1-mark" style={{ width: size, height: size }} role="img" aria-label={`${right} out of ${total}`}>
      <svg viewBox="0 0 148 148" aria-hidden="true">
        <path
          className="g1-mark__ring"
          pathLength="100"
          d="M92 14 C50 2 12 30 11 74 C10 116 42 138 78 137 C116 136 139 107 137 70 C135 34 104 10 66 17"
        />
      </svg>
      <span>
        <b>{right}</b>
        <i>{total}</i>
      </span>
    </div>
  );
}

export function Finish({ unit, act, lang, right, total, review = [], line }) {
  const i = unit.acts.indexOf(act);
  const done = readGrade(lang).done;
  const next = unit.acts.slice(i + 1).find((a) => !done[actKey(unit, a)]) || unit.acts.find((a) => !done[actKey(unit, a)]);
  const learn = act.type === 'learn';
  const isCheck = act.type === 'check';
  const heading = useRef(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <main className="g1-room g1-end">
      <div className="g1-room__body">
        <div className="g1-end__top">
          <Owl size={112} label="" />
          {!learn && total !== null && <Mark right={right} total={total} />}
        </div>
        <h1 ref={heading} tabIndex={-1}>
          {pickText(act.title, lang)}: finished
        </h1>
        <p className="g1-end__line">
          {isCheck &&
            (right >= 8 ? 'You are ready for the next unit. ' : 'With 8 you are ready to move on. Go over the words below, then try the check again. ')}
          {line || (learn ? `You have been through all ${total}.` : right === total ? 'Every one right on the first try.' : `${right} of ${total} right on the first try.`)}
        </p>
        {review.length > 0 && (
          <section className="g1-review" aria-labelledby="g1-review">
            <h2 id="g1-review">Look at {review.length === 1 ? 'this one' : 'these'} again</h2>
            <ul>
              {review.map((r) => (
                <li key={r.text + r.en}>
                  <Say text={r.text} lang={lang} className="g1-say g1-say--row">
                    <span lang={lang}>{r.text}</span>
                  </Say>
                  <span>{r.en}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <footer className="g1-foot">
        <div className="g1-foot__in">
          <a className="btn btn--ghost g1-btn" href={grade1Href(unit.id)}>
            All of {unit.title}
          </a>
          {next ? (
            <a className="btn g1-btn" href={grade1Href(unit.id, next.id)}>
              Next: {pickText(next.title, lang)}
            </a>
          ) : (
            <a className="btn g1-btn" href={grade1Href()}>
              Back to Grade 1
            </a>
          )}
        </div>
      </footer>
    </main>
  );
}

export { CheckIcon, SpeakerIcon };
