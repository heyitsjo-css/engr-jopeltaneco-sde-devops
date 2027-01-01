import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        telemetry: resolve(import.meta.dirname, 'apps/telemetry.html'),
        vulnerability: resolve(import.meta.dirname, 'apps/vulnerability.html'),
        incident: resolve(import.meta.dirname, 'apps/incident.html'),
      },
    },
  },
});
