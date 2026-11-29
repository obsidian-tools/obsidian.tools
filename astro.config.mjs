// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://obsidian.tools",
  vite: {
    build: {
      // @google/model-viewer bundles three.js (~1 MB, ~280 kB gzipped). It is
      // loaded as a deferred module script with a static poster image shown
      // until it's ready, so the size warning is expected.
      chunkSizeWarningLimit: 1200,
    },
  },
});
