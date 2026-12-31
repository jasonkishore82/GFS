import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ChubbyStickman from './ChubbyStickman.jsx';
// These two files are copied unchanged from SketchLab (src/characters).
import StickAgent from './StickAgent.jsx';

createRoot(document.getElementById('cast')).render(
  <StrictMode>
    <figure>
      <div className="plate plate--butter">
        <StickAgent label={false} size={420} />
      </div>
      <figcaption>Stick Agent</figcaption>
    </figure>
    <figure>
      <div className="plate plate--blush">
        <ChubbyStickman />
      </div>
      <figcaption>Chubby Stickman</figcaption>
    </figure>
  </StrictMode>,
);
