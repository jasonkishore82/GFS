import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps every asset path relative, so the built `dist/` folder
// works from any static host or sub-path (GitHub Pages, Netlify, a plain server).
// Two pages: the site itself, and the New Year page at /newyear/.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'newyear/index.html'] } },
});
