// Server-side helper for render-doodles.mjs: returns each doodle as a standalone SVG string.
import { renderToStaticMarkup } from 'react-dom/server';
import ids from '../src/illustrations/ids.json';
import { getIllustration, SPOTS } from '../src/illustrations/index.jsx';
import { OwlArt } from '../src/components/Owl.jsx';

const INK = '#262b63';
const INK_2 = '#262b63';

export function doodleSvgs() {
  return ids.map((id) => {
    const { art, spot, spot2, spot3 } = getIllustration(id);
    const colour = renderToStaticMarkup(<g>{art}</g>);
    const ink = renderToStaticMarkup(<g>{art}</g>);
    const css = `
      .c, .c * { stroke: none; fill: none; }
      .c .f, .c .fo { fill: ${SPOTS[spot]}; }
      .c .f2 { fill: ${SPOTS[spot2 || spot]}; } .c .f3 { fill: ${SPOTS[spot3 || 'cream']}; } .c .fp { fill: #f4efe4; }
      .i .hl { fill: #f4efe4; stroke: none; }
      .i { fill: none; stroke: ${INK}; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
      .i * { fill: none; }
      .i .fo { display: none; }
      .i .dot { fill: ${INK}; stroke: none; }
      .i .thin, .i .thin * { stroke-width: 1.4; stroke: ${INK_2}; opacity: 0.75; }
      .i .bold { stroke-width: 3.2; }`;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 104 104" width="104" height="104">` +
      `<style>${css}</style><g class="c">${colour}</g><g class="i">${ink}</g></svg>`;
    return { id, svg };
  });
}

// Finneas as a standalone SVG, for the site icon and the PNG. He is a flat vector, so his
// shapes carry their own colours. background: a fill for a rounded tile behind him, or none.
export function owlSvg({ viewBox = '4 14 112 102', background = null } = {}) {
  const art = renderToStaticMarkup(<OwlArt id="finneas-static" />);
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const tile = background
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.22}" fill="${background}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${tile}${art}</svg>`;
}
