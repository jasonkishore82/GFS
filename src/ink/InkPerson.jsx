import InkPortrait, { FigurePaused } from './InkPortrait.jsx';
import { PEOPLE } from './people.js';
import badges from '../illustrations/flat/badges.jsx';

// One or more ink portraits, head and shoulders, for a word. Still by default so a page of
// cards costs nothing; `animate` lets a single portrait blink, breathe and follow the pointer.
// A look may name a `badge` (a small flat drawing for a job) and its own `mood`.
export default function InkPerson({ id, size = 96, animate = false, mood = 'idle' }) {
  const look = PEOPLE[id];
  if (!look) return null;
  const list = Array.isArray(look) ? look : [look];
  // a group sits a little wider than one picture, so each face stays readable
  const each = list.length === 1 ? size : size * (list.length === 2 ? 0.72 : 0.58);
  const badge = !Array.isArray(look) && look.badge ? badges[look.badge] : null;
  return (
    <FigurePaused.Provider value={!animate}>
      <span className={`ink-person ink-person--${list.length}`} style={{ minWidth: size, height: size }} aria-hidden="true">
        {list.map(({ badge: _badge, ...l }, i) => (
          <InkPortrait key={i} body="bust" mood={l.mood || mood} label={false} follow={animate} size={each} {...l} />
        ))}
        {badge && (
          <svg className="ink-person__badge" viewBox="0 0 96 96" width={size * 0.44} height={size * 0.44}>
            <circle cx="48" cy="48" r="46" fill="#ffffff" />
            <circle cx="48" cy="48" r="46" fill="none" stroke="rgba(38,43,99,0.14)" strokeWidth="3" />
            <g transform="translate(9.6 9.6) scale(0.8)">{badge}</g>
          </svg>
        )}
      </span>
    </FigurePaused.Provider>
  );
}
