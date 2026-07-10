// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages project site, served under the org's custom domain:
  // https://sagelab.io/NuDesign-Website/
  site: 'https://sagelab.io',
  base: '/NuDesign-Website',
  // Trailing-slash-free, clean URLs. Static output by default.
  build: {
    inlineStylesheets: 'auto',
  },
});
