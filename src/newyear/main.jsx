import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Copied unchanged from SketchLab (src/characters), with AgentFigure.jsx, whose moves he uses.
import StickAgent from './StickAgent.jsx';

createRoot(document.getElementById('cast')).render(
  <StrictMode>
    <StickAgent label={false} size={520} />
  </StrictMode>,
);
