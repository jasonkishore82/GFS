import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps every asset path relative, so the built `dist/` folder
// works from any static host or sub-path (GitHub Pages, Netlify, a plain server).
export default defineConfig({
  base: './',
  plugins: [react()],
});
