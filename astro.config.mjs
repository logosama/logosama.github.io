// @ts-check
import { defineConfig } from 'astro/config';

import { satteri } from "@astrojs/markdown-satteri";

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://logosama.github.io',
  vite: {
    plugins: [tailwindcss()]
  },
  markdown: {
    processor: satteri(),
  },
});
