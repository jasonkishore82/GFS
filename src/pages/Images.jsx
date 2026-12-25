import { useEffect, useState } from 'react';
import assets from '../data/assets.json';
import { speak } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import InkPortrait from '../ink/InkPortrait.jsx';
import { ASSET_LOOKS } from '../ink/people.js';

// Game assets: drawings made for the interactive learning games, one card each, labelled with
// the word and a line to the drawing like the family photo, under a mind map of the word. Words live in
// src/data/assets.json and looks in ASSET_LOOKS (src/ink/people.js). Reachable at #/images
// and at /images/, which forwards here.
const FIG_W = 320;
const FIG_H = 552;
const W = 440;
const TOP = 90;
const H = TOP + FIG_H;

// A mind map above the drawing: the English word in the middle, branching out to the forms
// it takes in the chosen language, each with a short example. Positions are percentages of
// the map's box.
const BRANCH_SPOTS = [
  { x: 18, y: 26, side: 'l' },
  { x: 82, y: 26, side: 'r' },
  { x: 50, y: 86, side: 'b' },
];

function MindMap({ word, language, active, onPlay }) {
  const branches = word.map?.[language];
  if (!branches) return null;
  return (
    <div className="mindmap" aria-label={`Mind map for ${word.en}`}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="mindmap__lines" aria-hidden="true">
        {branches.map((b, i) => {
          const s = BRANCH_SPOTS[i % BRANCH_SPOTS.length];
          return <path key={b.w} d={`M50 30 C${(50 + s.x) / 2} 30 ${(50 + s.x) / 2} ${s.y * 0.6} ${s.x} ${s.y * 0.6}`} className="mindmap__line" />;
        })}
      </svg>
      <div className="mindmap__centre">{word.en}</div>
      {branches.map((b, i) => {
        const s = BRANCH_SPOTS[i % BRANCH_SPOTS.length];
        const on = active === `${word.en}:${b.w}`;
        return (
          <button
            key={b.w}
            type="button"
            className={`mindmap__node mindmap__node--${s.side}${on ? ' is-on' : ''}`}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            onClick={() => onPlay(`${word.en}:${b.w}`, b.ex)}
          >
            <strong lang={language}>{b.w}</strong>
            <span className="mindmap__gloss">{b.en}</span>
            <span className="mindmap__ex" lang={language}>
              {b.ex}
            </span>
            <span className="mindmap__gloss">{b.exEn}</span>
          </button>
        );
      })}
    </div>
  );
}

function AssetCard({ word, language, active, onPlay, onPlayText }) {
  const look = ASSET_LOOKS[word.asset];
  const on = active === word.en;
  if (!look) return null;
  const x = W / 2;
  const chest = TOP + 285;
  return (
    <li className="asset">
      <MindMap word={word} language={language} active={active} onPlay={onPlayText} />
      <div className="body__stage asset__stage" style={{ aspectRatio: `${W} / ${H}` }}>
        <div className="body__man" style={{ left: `${((x - FIG_W / 2) / W) * 100}%`, top: `${(TOP / H) * 100}%`, width: `${(FIG_W / W) * 100}%` }}>
          <InkPortrait body="full" mood={active && active.startsWith(word.en) ? 'laugh' : look.mood || 'idle'} label={false} size={300} style={{ width: '100%' }} {...look} />
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="body__svg family__lines" aria-hidden="true">
          <g className={`body__mark${on ? ' is-on' : ''}`}>
            <path d={`M${x} 44 V${chest}`} className="body__leader family__leader" />
            <circle cx={x} cy={chest} r={on ? 12 : 9} className="body__dot" />
            <circle cx={x} cy={chest} r="3.5" fill="#fff" />
          </g>
        </svg>
        <button
          type="button"
          className={`body__label family__label${on ? ' is-on' : ''}`}
          style={{ left: '50%', top: `${(44 / H) * 100}%` }}
          onClick={onPlay}
          aria-label={`${word[language]}, ${word.en}`}
        >
          <span key={language} className="body__word" lang={language}>
            {word[language]}
          </span>
        </button>
      </div>
      <p className="asset__en muted">{word.en}</p>
    </li>
  );
}

export default function Images() {
  const { language } = useLanguage();
  const [active, setActive] = useState(null);
  const target = TARGETS.find((t) => t.code === language);

  useEffect(() => {
    document.title = 'Game assets · GFS';
  }, []);

  const playText = (key, text) => {
    setActive(key);
    speak(text, language, { onEnd: () => setActive((a) => (a === key ? null : a)) });
  };
  const play = (word) => playText(word.en, word[language]);

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Game assets</h1>
          <p className="muted">
            Drawings for the interactive learning games, labelled in {target.english}. Tap a label to hear it.
          </p>
        </div>
        <LanguagePill />
      </header>
      <ul className="assets assets--wide">
        {assets.words.map((w) => (
          <AssetCard key={w.asset} word={w} language={language} active={active} onPlay={() => play(w)} onPlayText={playText} />
        ))}
      </ul>
    </main>
  );
}
