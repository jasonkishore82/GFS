import { useEffect, useMemo, useState } from 'react';
import { getSection } from '../data/index.js';
import { speak } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import BodyFigure from '../components/BodyFigure.jsx';

// The figure sits on a 400 × 400 grid, shifted right by PAD so there is room for the
// labels on both sides. Labels are HTML buttons placed over the drawing in percentages.
const W = 480;
const PAD = 40;
const LEFT_EDGE = 128;
const RIGHT_EDGE = 352;
const GAP = 30;

function spread(items) {
  const sorted = [...items].sort((a, b) => a.y - b.y);
  let last = -Infinity;
  for (const item of sorted) {
    item.ly = Math.max(item.y, last + GAP);
    last = item.ly;
  }
  const overflow = last - 390;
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
        const [x, y, side] = section.points[w.en];
        return { word: w, x: x + PAD, y, side };
      });
    return [...spread(placed.filter((p) => p.side === 'l')), ...spread(placed.filter((p) => p.side === 'r'))];
  }, [section]);

  if (!section) return null;

  const play = (word) => {
    setActive(word.en);
    speak(word[language], language, { onEnd: () => setActive((a) => (a === word.en ? null : a)) });
  };

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <p className="eyebrow">Parts of the body</p>
          <h1>Point, read, listen.</h1>
          <p className="muted">
            {parts.length} parts in {target.english}. Tap a label to hear it.
          </p>
        </div>
        <LanguagePill />
      </header>

      <div className="body card">
        <div className="body__stage">
          <svg viewBox={`0 0 ${W} 400`} className="body__svg" role="img" aria-label="A man with his body parts labelled">
            <g transform={`translate(${PAD} 0)`}>
              <BodyFigure />
            </g>
            {parts.map((p) => {
              const edge = p.side === 'l' ? LEFT_EDGE : RIGHT_EDGE;
              const on = active === p.word.en;
              return (
                <g key={p.word.en} className={`body__mark${on ? ' is-on' : ''}`}>
                  <path d={`M${p.x} ${p.y} L${(p.x + edge) / 2} ${p.ly} L${edge} ${p.ly}`} className="body__leader" />
                  <circle cx={p.x} cy={p.y} r={on ? 7 : 5} className="body__dot" />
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
                top: `${(p.ly / 400) * 100}%`,
                ...(p.side === 'l'
                  ? { right: `${((W - LEFT_EDGE) / W) * 100}%` }
                  : { left: `${(RIGHT_EDGE / W) * 100}%` }),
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
