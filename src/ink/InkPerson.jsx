import InkPortrait, { FigurePaused } from './InkPortrait.jsx';
import { PEOPLE } from './people.js';

// One or more ink portraits, head and shoulders, for a word. Still by default so a page of
// cards costs nothing; `animate` lets a single portrait blink, breathe and follow the pointer.
export default function InkPerson({ id, size = 96, animate = false, mood = 'idle' }) {
  const look = PEOPLE[id];
  if (!look) return null;
  const list = Array.isArray(look) ? look : [look];
  // a group sits a little wider than one picture, so each face stays readable
  const each = list.length === 1 ? size : size * (list.length === 2 ? 0.72 : 0.58);
  return (
    <FigurePaused.Provider value={!animate}>
      <span className={`ink-person ink-person--${list.length}`} style={{ minWidth: size, height: size }} aria-hidden="true">
        {list.map((l, i) => (
          <InkPortrait key={i} body="bust" mood={mood} label={false} follow={animate} size={each} {...l} />
        ))}
      </span>
    </FigurePaused.Provider>
  );
}
