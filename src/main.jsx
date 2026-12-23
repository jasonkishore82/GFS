import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { applyStoredTheme } from './lib/theme.jsx';
import '@fontsource-variable/inter/index.css';
import './styles/app.css';
import './styles/doodles.css';

applyStoredTheme();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
