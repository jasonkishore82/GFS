import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { applyStoredTheme } from './lib/theme.jsx';
import '@fontsource-variable/besley/index.css';
import '@fontsource-variable/libre-franklin/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/app.css';
import './styles/learn.css';
import './styles/lesson.css';
import './styles/doodles.css';
import './styles/words.css';
import './styles/practice.css';
import './styles/progress.css';
import './styles/welcome.css';
import './styles/school.css';

applyStoredTheme();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
