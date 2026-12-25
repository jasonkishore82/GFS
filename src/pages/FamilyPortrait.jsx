import { useEffect, useMemo, useState } from 'react';
import { getSection } from '../data/index.js';
import { speak } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import InkPortrait from '../ink/InkPortrait.jsx';
import { ArrowLeft } from '../components/Icons.jsx';
import { wordsHref } from '../lib/router.js';
import { FAMILY_PORTRAIT } from '../ink/people.js';

// Interactive learning: the family standing together, each person full body, with a label
// above and a line down to them. Each person sits in a slot as wide as one full-body
// portrait (its grid is 320 x 552); the labels sit in a band above.
const SLOT = 320;
const TOP = 96;
const FIG = 552;
const W = SLOT * FAMILY_PORTRAIT.length;
const H = TOP + FIG;
// Where the line ends, in the portrait's own grid: the chest of an adult; children are drawn
// smaller from the feet up, so their chest sits lower.
const chestY = (look) => TOP + (look.young ? 530 - (530 - 236) * 0.84 : 236);

export default function FamilyPortrait() {
  const family = getSection('family');
  const { language } = useLanguage();
  const [active, setActive] = useState(null);
  const target = TARGETS.find((t) => t.code === language);

  useEffect(() => {
    document.title = 'Family portrait · GFS';
  }, []);

  const people = useMemo(
    () =>
      FAMILY_PORTRAIT.map(({ en, look }, i) => ({
        en,
        look,
        word: family?.words.find((w) => w.en === en),
        x: SLOT * i + SLOT / 2,
        y: chestY(look),
      })).filter((p) => p.word),
    [family],
  );

  const play = (word) => {
    setActive(word.en);
    speak(word[language], language, { onEnd: () => setActive((a) => (a === word.en ? null : a)) });
  };

  return (
    <main className="wrap page">
      <a className="back" href={wordsHref}>
        <ArrowLeft /> Words
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>Family portrait</h1>
          <p className="muted">
            {people.length} family members in {target.english}. Tap a name to hear it.
          </p>
        </div>
        <LanguagePill />
      </header>

      <div className="body">
        <div className="body__stage family__stage" style={{ aspectRatio: `${W} / ${H}` }}>
          {people.map((p, i) => (
            <div
              key={p.en}
              className="body__man"
              style={{ left: `${((SLOT * i) / W) * 100}%`, top: `${(TOP / H) * 100}%`, width: `${(SLOT / W) * 100}%` }}
            >
              <InkPortrait body="full" mood={active === p.en ? 'happy' : 'idle'} label={false} size={300} style={{ width: '100%' }} {...p.look} />
            </div>
          ))}
          <svg viewBox={`0 0 ${W} ${H}`} className="body__svg" aria-hidden="true">
            {people.map((p) => {
              const on = active === p.en;
              return (
                <g key={p.en} className={`body__mark${on ? ' is-on' : ''}`}>
                  <path d={`M${p.x} 64 V${p.y}`} className="body__leader family__leader" />
                  <circle cx={p.x} cy={p.y} r={on ? 12 : 9} className="body__dot" />
                  <circle cx={p.x} cy={p.y} r="3.5" fill="#fff" />
                </g>
              );
            })}
          </svg>
          {people.map((p) => (
            <button
              key={p.en}
              type="button"
              className={`body__label family__label${active === p.en ? ' is-on' : ''}`}
              style={{ left: `${(p.x / W) * 100}%`, top: `${(36 / H) * 100}%` }}
              onClick={() => play(p.word)}
              aria-label={`${p.word[language]}, ${p.en}`}
            >
              <span key={language} className="body__word" lang={language}>
                {p.word[language]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <ul className="chips" aria-label="Family members">
        {people.map((p) => (
          <li key={p.en}>
            <button type="button" className={`chip${active === p.en ? ' is-on' : ''}`} onClick={() => play(p.word)}>
              <span lang={language}>{p.word[language]}</span>
              <span className="muted">{p.en}</span>
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
