// Server-side helper for render-doodles.mjs: returns each picture as a standalone SVG string.
// Flat drawings, action pictures and ink portraits all carry their own colours, so no
// stylesheet is needed. A picture that moves on the site is shown at its clearest moment.
import { renderToStaticMarkup } from 'react-dom/server';
import ids from '../src/illustrations/ids.json';
import { getIllustration } from '../src/illustrations/index.jsx';
import { PEOPLE, isPerson } from '../src/ink/people.js';
import { portrait } from '../src/ink/portraits.jsx';
import { SCENES, SceneArt, isScene } from '../src/ink/scenes.jsx';
import { OwlArt } from '../src/components/Owl.jsx';

// An ink portrait, as InkPerson draws it; a group is fitted into the square.
function PersonArt({ id }) {
  const { w, still, art } = portrait(id);
  return <svg width="96" height="96" viewBox={`0 0 ${w} 96`} preserveAspectRatio="xMidYMax meet">{art(still)}</svg>;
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
