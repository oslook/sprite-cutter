import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * SSR build used only by scripts/prerender.mjs. Emits `entry-server.js` and
 * `i18n.js` as plain ESM so the prerender script can import both the renderer
 * and the locale metadata from one place.
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
  ssr: {
    // gifenc predates "exports" and points `main` at a CJS bundle, so Node
    // would resolve the externalised import to CommonJS and fail on the named
    // exports. Bundling it in makes the SSR output use its ESM build.
    noExternal: ['gifenc'],
  },
  build: {
    ssr: true,
    outDir: 'dist-ssr',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        'entry-server': path.resolve(__dirname, 'entry-server.tsx'),
        i18n: path.resolve(__dirname, 'i18n/index.ts'),
      },
      output: {
        format: 'esm',
        entryFileNames: '[name].js',
      },
    },
  },
});