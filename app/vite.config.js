import { defineConfig } from 'vite';
import { halaman } from './src/halaman.js';

// base = nama repo, karena situs terbit di defsayurinda.github.io/defsa-pusat/
export default defineConfig({
  base: '/defsa-pusat/',
  build: { chunkSizeWarningLimit: 700 },
  plugins: [{ name: 'isi-halaman', transformIndexHtml: { order: 'pre', handler: (h) => h.replace('<!--ISI-->', halaman()) } }],
});
