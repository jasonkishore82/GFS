// Server-side helper for render-doodles.mjs: returns each drawing as a standalone SVG string.
// The drawings are flat shapes that carry their own colours, so no stylesheet is needed.
import { renderToStaticMarkup } from 'react-dom/server';
import ids from '../src/illustrations/ids.json';
import { getIllustration } from '../src/illustrations/index.jsx';
import { OwlArt } from '../src/components/Owl.jsx';

export function doodleSvgs() {
  return ids.map((id) => {
    const markup = renderToStaticMarkup(<g>{getIllustration(id).art}</g>);
    return {
      id,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 104 104" width="104" height="104">${markup}</svg>`,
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
