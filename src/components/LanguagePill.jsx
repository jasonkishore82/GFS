import { useLayoutEffect, useRef, useState } from 'react';
import { TARGETS, useLanguage } from '../lib/language.jsx';

// Pill-shaped switch for the languages shown on the site (see TARGETS). When the choice changes, the
// highlight first stretches to cover both the old and the new option, then settles
// on the new one, so it reads as sliding across.
export default function LanguagePill() {
  const { language, setLanguage } = useLanguage();
  const refs = useRef({});
  const [box, setBox] = useState(null);
  const current = useRef(language);

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[language];
      if (el) setBox({ left: el.offsetLeft, width: el.offsetWidth, stretch: false });
    };
    const from = refs.current[current.current];
    const to = refs.current[language];
    if (box && from && to && current.current !== language) {
      const left = Math.min(from.offsetLeft, to.offsetLeft);
      const right = Math.max(from.offsetLeft + from.offsetWidth, to.offsetLeft + to.offsetWidth);
      setBox({ left, width: right - left, stretch: true });
      const timer = window.setTimeout(measure, 170);
      current.current = language;
      return () => window.clearTimeout(timer);
    }
    current.current = language;
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  return (
    <div className="pill" role="radiogroup" aria-label="Language">
      {box && (
        <span
          className={`pill__thumb${box.stretch ? ' is-stretching' : ''}`}
          style={{ transform: `translateX(${box.left}px)`, width: `${box.width}px` }}
          aria-hidden="true"
        />
      )}
      {TARGETS.map((t) => (
        <button
          key={t.code}
          ref={(el) => {
            refs.current[t.code] = el;
          }}
          type="button"
          role="radio"
          aria-checked={language === t.code}
          className={`pill__option${language === t.code ? ' is-active' : ''}`}
          onClick={() => setLanguage(t.code)}
          lang={t.code}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
}
