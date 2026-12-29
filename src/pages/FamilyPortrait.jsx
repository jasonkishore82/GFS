import { useEffect, useMemo, useState } from 'react';
import { getSection } from '../data/index.js';
import { speak } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import InkPortrait from '../ink/InkPortrait.jsx';
import { wordsHref } from '../lib/router.js';
import { FAMILY_PORTRAIT } from '../ink/people.js';

// Interactive learning: the family posed together like a photograph, in a frame. The adults'
// names sit above the photo and the children's below it, each with a line to the person. Under the photo,
// each person's role is listed with what they are: the father is a man, the brother a boy
// and a son. Everything is in the photo's grid; each full-body portrait is 320 x 552.
const FIG_W = 320;
const FIG_H = 552;
const W = 1040;
const TOP = 150;
const BOTTOM = 150;
const FRONT_DROP = 12;
const PHOTO_Y = TOP;
const PHOTO_H = FIG_H - 20;
const H = TOP + PHOTO_H + BOTTOM;
// Where each line ends, in the portrait's own grid: the middle of the chest. Children and
// babies are drawn smaller from the feet up, so theirs sits lower.
const chestY = (look) => (look.baby ? 440 : look.young ? 335 : 285);
const BACK_ROWS = [40, 100];
const FRONT_ROWS = [H - 105, H - 45];

export default function FamilyPortrait() {
  const family = getSection('family');
  const { language } = useLanguage();
  const [active, setActive] = useState(null);
  const target = TARGETS.find((t) => t.code === language);

  useEffect(() => {
    document.title = 'Family portrait · GFS';
  }, []);

  const find = (en) => family?.words.find((w) => w.en === en);

  const people = useMemo(() => {
    let back = 0;
    let front = 0;
    return FAMILY_PORTRAIT.map((p) => {
      const word = find(p.en);
      const labelY = p.front ? FRONT_ROWS[front++ % 2] : BACK_ROWS[back++ % 2];
      const drop = p.front ? FRONT_DROP : 0;
      return { ...p, word, drop, is: p.is.map(find).filter(Boolean), y: PHOTO_Y + chestY(p.look) - 24 + drop, labelY };
    }).filter((p) => p.word);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [family]);

  const play = (word) => {
    // First the sound: starting it ends the word before, which may be this same one.
    speak(word[language], language, { onEnd: () => setActive((a) => (a === word.en ? null : a)) });
    setActive(word.en);
  };
  const isOn = (p) => active === p.en || p.is.some((w) => w.en === active);
  const drawOrder = [...people.filter((p) => !p.front), ...people.filter((p) => p.front)];

  return (
    <main className="wrap page">
      <a className="back" href={wordsHref}>
        Back to Words
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>Family portrait</h1>
          <p className="muted">A family photo in {target.english}. Tap a name to hear it.</p>
        </div>
        <LanguagePill />
      </header>

      <div className="body">
        <div className="body__stage family__stage" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="body__svg family__frame" aria-hidden="true">
            <rect x="40" y={PHOTO_Y - 10} width={W - 80} height={PHOTO_H + 20} rx="10" className="family__mat" />
            <rect x="62" y={PHOTO_Y + 12} width={W - 124} height={PHOTO_H - 24} rx="4" className="family__backdrop" />
            <rect x="62" y={PHOTO_Y + PHOTO_H - 120} width={W - 124} height="108" className="family__floor" />
          </svg>
          {drawOrder.map((p) => (
            <div
              key={p.en}
              className="body__man family__person"
              style={{
                left: `${((p.x - FIG_W / 2) / W) * 100}%`,
                top: `${((PHOTO_Y + PHOTO_H - FIG_H - 20 + p.drop) / H) * 100}%`,
                width: `${(FIG_W / W) * 100}%`,
                zIndex: p.front ? 2 : 1,
              }}
            >
              <InkPortrait body="full" mood={isOn(p) ? 'laugh' : p.look.mood || 'idle'} label={false} size={300} style={{ width: '100%' }} {...p.look} />
            </div>
          ))}
          <svg viewBox={`0 0 ${W} ${H}`} className="body__svg family__lines" aria-hidden="true">
            {people.map((p) => {
              const on = isOn(p);
              return (
                <g key={p.en} className={`body__mark${on ? ' is-on' : ''}`}>
                  <path d={`M${p.x} ${p.labelY} V${p.y}`} className="body__leader family__leader" />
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
              className={`body__label family__label${isOn(p) ? ' is-on' : ''}`}
              style={{ left: `${(p.x / W) * 100}%`, top: `${(p.labelY / H) * 100}%` }}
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

      <ul className="family__list" aria-label="Who is who">
        {people.map((p) => (
          <li key={p.en} className="family__row">
            <button type="button" className={`chip chip--strong${active === p.en ? ' is-on' : ''}`} onClick={() => play(p.word)}>
              <span lang={language}>{p.word[language]}</span>
              <span className="muted">{p.en}</span>
            </button>
            <span className="family__is muted" aria-hidden="true">
              =
            </span>
            {p.is.map((w) => (
              <button key={w.en} type="button" className={`chip${active === w.en ? ' is-on' : ''}`} onClick={() => play(w)}>
                <span lang={language}>{w[language]}</span>
                <span className="muted">{w.en}</span>
              </button>
            ))}
          </li>
        ))}
      </ul>
    </main>
  );
}
