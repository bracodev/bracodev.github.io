import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bracodev.github.io',
  base: '/',
  base: '/',
  output: 'static',
  trailingSlash: 'never',
  server: {
    port: 4040
  },
  prefetch: false,
  build: {
    format: 'file'
  }
});