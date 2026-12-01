import { defineConfig } from 'vite';

// Relative base so the build runs from any folder (itch.io serves games from a subpath).
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 2000 },
});
