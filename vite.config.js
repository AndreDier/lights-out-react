import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes every asset path in the build relative, so the contents of
// `dist/` work from any folder on GitHub Pages (e.g. ardierc2.github.io/10/).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // The Firebase SDK alone is ~700 kB minified; silence the default 500 kB warning.
    chunkSizeWarningLimit: 1000,
  },
});
