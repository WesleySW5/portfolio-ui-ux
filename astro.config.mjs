// @ts-check
import { defineConfig } from 'astro/config';

// Statische site: alle inhoud staat al in de HTML die de server stuurt.
export default defineConfig({
  site: 'https://example.netlify.app', // TODO: vervangen door de echte URL na het online zetten
  trailingSlash: 'ignore',
});
