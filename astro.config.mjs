// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site: https://sageselab.github.io/NuDesign-Website/
  site: 'https://sageselab.github.io',
  base: '/NuDesign-Website',
  // Trailing-slash-free, clean URLs. Static output by default.
  build: {
    inlineStylesheets: 'auto',
  },
});
