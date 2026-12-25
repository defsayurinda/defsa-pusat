import { defineConfig } from 'vite';
import { halaman, ruangKerja } from './src/halaman.js';

// base = nama repo, karena situs terbit di defsayurinda.github.io/defsa-pusat/
export default defineConfig({
  base: '/defsa-pusat/',
  build: { chunkSizeWarningLimit: 900, rolldownOptions: { input: ['index.html', 'ruang-kerja/index.html'] } },
  plugins: [{ name: 'isi-halaman', transformIndexHtml: { order: 'pre', handler: (h) => h.replace('<!--ISI-->', halaman).replace('<!--KERJA-->', ruangKerja) } }],
});
