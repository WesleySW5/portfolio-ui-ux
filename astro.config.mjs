// @ts-check
import { defineConfig } from 'astro/config';

// Statische site: alle inhoud staat al in de HTML die de server stuurt.
export default defineConfig({
  site: 'https://wesley-steijvers-wolfs.netlify.app',
  trailingSlash: 'ignore',
});
