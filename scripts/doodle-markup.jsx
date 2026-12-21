// Server-side helper for render-doodles.mjs: returns each doodle as a standalone SVG string.
import { renderToStaticMarkup } from 'react-dom/server';
import ids from '../src/illustrations/ids.json';
import { getIllustration, SPOTS } from '../src/illustrations/index.jsx';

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
