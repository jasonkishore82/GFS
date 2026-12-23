// Server-side helper for render-doodles.mjs: returns each doodle as a standalone SVG string.
import { renderToStaticMarkup } from 'react-dom/server';
import ids from '../src/illustrations/ids.json';
import { getIllustration, SPOTS } from '../src/illustrations/index.jsx';
import { OwlArt, COLOURS } from '../src/components/Owl.jsx';

const INK = '#1f1d1a';
const INK_2 = '#4b463e';

export function doodleSvgs() {
  return ids.map((id) => {
    const { art, spot } = getIllustration(id);
    const colour = renderToStaticMarkup(<g transform="translate(3.2 3.4)">{art}</g>);
    const ink = renderToStaticMarkup(<g>{art}</g>);
    const css = `
      .c, .c * { stroke: none; fill: none; }
      .c .f, .c .fo { fill: ${SPOTS[spot]}; }
      .i { fill: none; stroke: ${INK}; stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round; }
      .i * { fill: none; }
      .i .fo { display: none; }
      .i .dot { fill: ${INK}; stroke: none; }
      .i .thin, .i .thin * { stroke-width: 1.8; stroke: ${INK_2}; }
      .i .bold { stroke-width: 3.4; }`;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 104 104" width="104" height="104">` +
      `<style>${css}</style><g class="c">${colour}</g><g class="i">${ink}</g></svg>`;
    return { id, svg };
  });
}

// Finneas as a standalone SVG, for the site icon and the PNG.
// background: a fill colour for a rounded tile behind the owl, or none.
export function owlSvg({ viewBox = '-2 8 124 112', background = null } = {}) {
  const art = renderToStaticMarkup(<OwlArt />);
  const colour = renderToStaticMarkup(<g transform="translate(3.2 3.4)"><OwlArt /></g>);
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const css = `
    .c, .c * { stroke: none; fill: none; }
    .c .f { fill: ${COLOURS['--spot']}; } .c .f2 { fill: ${COLOURS['--spot-2']}; }
    .c .f3 { fill: ${COLOURS['--spot-3']}; } .c .f4 { fill: ${COLOURS['--spot-4']}; }
    .c .fp { fill: #f4efe4; }
    .i { fill: none; stroke: ${INK}; stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round; }
    .i * { fill: none; }
    .i .dot { fill: ${INK}; stroke: none; } .i .hl { fill: #f4efe4; stroke: none; }
    .i .thin, .i .thin * { stroke-width: 1.8; stroke: ${INK_2}; }
    .i .bold { stroke-width: 3.4; }`;
  const tile = background
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.22}" fill="${background}"/>`
    : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">` +
    `<style>${css}</style>${tile}<g class="c">${colour}</g><g class="i">${art}</g></svg>`
  );
}
