
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  devtools: {
    apply: 'serve',
  },
  plugins: [
    react(),
    visualizer({
      filename: 'bundle-report.html',
      title: 'AI Engineering Universe — Bundle Analysis',
      open: false,
      gzipSize: true,
      brotliSize: true,
      template: 'treemap',
    }),
  ],
});
