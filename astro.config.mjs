import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = "https://bracodev.github.io";
const defaultLocale = "es";
const supportedLocales = ["es", "en"];

export default defineConfig({
  site: siteUrl,
  base: "/",
  base: "/",
  output: "static",
  trailingSlash: "never",

  server: {
    port: 4040,
  },

  i18n: {
    defaultLocale,
    locales: supportedLocales,
    routing: {
      prefixDefaultLocale: true,
    },
  },

  prefetch: false,

  build: {
    format: "file",
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale,
        locales: {
          es: "es-ES",
          en: "en-US",
        },
      },
    }),
  ]
});