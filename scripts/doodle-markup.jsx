// Server-side helper for render-doodles.mjs: returns each picture as a standalone SVG string.
// Flat drawings, action pictures and ink portraits all carry their own colours, so no
// stylesheet is needed. A picture that moves on the site is shown at its clearest moment.
import { renderToStaticMarkup } from 'react-dom/server';
import ids from '../src/illustrations/ids.json';
import { getIllustration } from '../src/illustrations/index.jsx';
import badges from '../src/illustrations/flat/badges.jsx';
import Fig from '../src/ink/figure.jsx';
import { PEOPLE, isPerson } from '../src/ink/people.js';
import { SCENES, SceneArt, isScene } from '../src/ink/scenes.jsx';
import { OwlArt } from '../src/components/Owl.jsx';

// An ink portrait, as InkPerson draws it: one to three people, and a job's badge.
function PersonArt({ id }) {
  const look = PEOPLE[id];
  const list = Array.isArray(look) ? look : [look];
  const s = [0.375, 0.285, 0.23][list.length - 1];
  const xs = [[48], [26, 70], [17, 48, 79]][list.length - 1];
  const badge = !Array.isArray(look) && look.badge ? badges[look.badge] : null;
  return (
    <>
      {list.map((l, i) => <Fig key={i} look={l} bust s={s * (l.young ? 0.94 : l.baby ? 0.86 / 0.62 : 1)} at={[xs[i], 96]} mood={l.mood || 'idle'} />)}
      {badge && (
        <g transform="translate(54 53) scale(0.44)">
          <circle cx="48" cy="48" r="46" fill="#ffffff" />
          <circle cx="48" cy="48" r="46" fill="none" stroke="rgba(38,43,99,0.14)" strokeWidth="3" />
          <g transform="translate(9.6 9.6) scale(0.8)">{badge}</g>
        </g>
      )}
    </>
  );
}

const artOf = (id) => (isScene(id) ? <SceneArt id={id} /> : isPerson(id) ? <PersonArt id={id} /> : getIllustration(id).art);

export function doodleSvgs() {
  const all = [...new Set([...ids, ...Object.keys(SCENES), ...Object.keys(PEOPLE)])];
  return all.map((id) => {
    const ink = isScene(id) || isPerson(id);
    const markup = renderToStaticMarkup(<g>{artOf(id)}</g>);
    // ink pictures are cut off at their own edge; flat ones may reach a little past it
    const inner = ink ? `<svg x="0" y="0" width="96" height="96" viewBox="0 0 96 96">${markup}</svg>` : markup;
    return {
      id,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 104 104" width="104" height="104">${inner}</svg>`,
    };
  });
}

// Finneas as a standalone SVG, for the site icon and the PNG.
// background: a fill for a rounded tile behind him, or none.
export function owlSvg({ viewBox = '4 14 112 102', background = null } = {}) {
  const art = renderToStaticMarkup(<OwlArt id="finneas-static" />);
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const tile = background
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.22}" fill="${background}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${tile}${art}</svg>`;
}
