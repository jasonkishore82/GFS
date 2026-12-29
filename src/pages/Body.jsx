import { useEffect, useMemo, useState } from 'react';
import { getSection } from '../data/index.js';
import { speak } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import InkPortrait from '../ink/InkPortrait.jsx';
import { wordsHref } from '../lib/router.js';
import { BODY_MAN } from '../ink/people.js';

// The man is a full-body ink portrait, whose own grid runs from x -40 to 280 and y -4 to 548.
// He sits in the middle of a wider stage, with labels on both sides. Points in body.json are
// in his grid; leader lines and dots are drawn in the stage's.
const LABEL = 190;
const W = 320 + LABEL * 2;
const H = 552;
const toStage = ([x, y]) => [x + 40 + LABEL, y + 4];
const LEFT_EDGE = LABEL - 8;
const RIGHT_EDGE = LABEL + 320 + 8;
const GAP = 36;

function spread(items) {
  const sorted = [...items].sort((a, b) => a.y - b.y);
  let last = -Infinity;
  for (const item of sorted) {
    item.ly = Math.max(item.y, last + GAP);
    last = item.ly;
  }
  const overflow = last - (H - 14);
  if (overflow > 0) for (const item of sorted) item.ly -= overflow;
  return sorted;
}

export default function Body() {
  const section = getSection('body');
  const { language } = useLanguage();
  const [active, setActive] = useState(null);
  const target = TARGETS.find((t) => t.code === language);

  useEffect(() => {
    document.title = 'Parts of the body · GFS';
  }, []);

  const parts = useMemo(() => {
    if (!section) return [];
    const placed = section.words
      .filter((w) => section.points?.[w.en])
      .map((w) => {
        const [px, py, side] = section.points[w.en];
        const [x, y] = toStage([px, py]);
        return { word: w, x, y, side };
      });
    return [...spread(placed.filter((p) => p.side === 'l')), ...spread(placed.filter((p) => p.side === 'r'))];
  }, [section]);

  if (!section) return null;

  const play = (word) => {
    // First the sound: starting it ends the word before, which may be this same one.
    speak(word[language], language, { onEnd: () => setActive((a) => (a === word.en ? null : a)) });
    setActive(word.en);
  };

  return (
    <main className="wrap page">
      <a className="back" href={wordsHref}>
        Back to Words
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>Parts of the body</h1>
          <p className="muted">
            {parts.length} parts in {target.english}. Tap a label to hear it.
          </p>
        </div>
        <LanguagePill />
      </header>

      <div className="body">
        <div className="body__stage" style={{ aspectRatio: `${W} / ${H}` }}>
          <div className="body__man" style={{ left: `${(LABEL / W) * 100}%`, width: `${(320 / W) * 100}%` }}>
            <InkPortrait body="full" mood="idle" label={false} follow size={400} style={{ width: '100%' }} {...BODY_MAN} />
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="body__svg" aria-hidden="true">
            {parts.map((p) => {
              const edge = p.side === 'l' ? LEFT_EDGE : RIGHT_EDGE;
              const on = active === p.word.en;
              return (
                <g key={p.word.en} className={`body__mark${on ? ' is-on' : ''}`}>
                  <path d={`M${p.x} ${p.y} L${(p.x + edge) / 2} ${p.ly} L${edge} ${p.ly}`} className="body__leader" />
                  <circle cx={p.x} cy={p.y} r={on ? 7 : 5.5} className="body__dot" />
                  <circle cx={p.x} cy={p.y} r="2" fill="#fff" />
                </g>
              );
            })}
          </svg>
          {parts.map((p) => (
            <button
              key={p.word.en}
              type="button"
              className={`body__label body__label--${p.side}${active === p.word.en ? ' is-on' : ''}`}
              style={{
                top: `${(p.ly / H) * 100}%`,
                ...(p.side === 'l' ? { right: `${((W - LEFT_EDGE) / W) * 100}%` } : { left: `${(RIGHT_EDGE / W) * 100}%` }),
              }}
              onClick={() => play(p.word)}
              aria-label={`${p.word[language]}, ${p.word.en}`}
            >
              <span key={language} className="body__word" lang={language}>
                {p.word[language]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <ul className="chips" aria-label="All parts">
        {parts
          .slice()
          .sort((a, b) => a.y - b.y)
          .map((p) => (
            <li key={p.word.en}>
              <button type="button" className={`chip${active === p.word.en ? ' is-on' : ''}`} onClick={() => play(p.word)}>
                <span lang={language}>{p.word[language]}</span>
                <span className="muted">{p.word.en}</span>
              </button>
            </li>
          ))}
      </ul>
    </main>
  );
}
