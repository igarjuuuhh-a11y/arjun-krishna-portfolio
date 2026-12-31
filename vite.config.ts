import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { cpSync } from 'node:fs';

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), {
    name: 'copy-scroll-frames',
    closeBundle() {
      cpSync('frames', 'dist/frames', { recursive: true });
    }
  }],
  esbuild: { jsx: 'automatic' }
});
