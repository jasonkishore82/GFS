import Fig, { Ground } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt } from './moves.js';

// Pictures for new daily words go here, one entry per picture id. INK-PORTRAITS.md has the
// steps and the checklist. Copy the shape of `sample`, which isn't a word on the site.
const sample = {
  loop: 2.4,
  still: 0.3,
  art: (u) => (
    <>
      <Ground x={48} />
      <Fig look={CAST.sam} s={0.21} at={[48, 91]} mood={{ smile: 8, w: 14, brow: 3, blush: 1 }} blink={blinkAt(u, 0.7)}
        armR={{ to: [96, 150 + 8 * Math.sin(u * 2 * Math.PI)], bend: 1, hand: 'open' }} />
    </>
  ),
};

export const samples = { sample };
export default {};
