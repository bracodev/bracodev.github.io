## Development

Start the dev server on port 4040:

```
npx astro dev
```

The dev server includes HMR — changes recompile automatically. Runs on port 4040.

### Server Management

- `npx astro dev stop` — Stop the server
- `npx astro dev status` — Check if running
- `npx astro dev logs` — View logs

### Build for Production

```
npx astro build
```

Output goes to `dist/` (configured for GitHub Pages at `/`)

## Routes Structure

All pages use dynamic `[lang]` routing with `/{en,es}/` prefix:

| Route | Description |
|-------|-------------|
| `/` | Redirects to `/en` |
| `/{lang}` | Home page |
| `/{lang}/portfolio` | Portfolio |
| `/{lang}/blog` | Blog listing |
| `/{lang}/blog/{slug}` | Blog post |

### Links Pattern

All internal links MUST include the language prefix:
- ✅ `/en/portfolio`
- ❌ `/portfolio` (missing language)

## Stack

- **Framework**: Astro 5.x
- **UI**: Vue 3 (via @astrojs/vue)
- **Styling**: CSS with Custom Properties
- **Animations**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **CMS**: Sveltia CMS (public/admin)

## Recent Changes

### Path Change (Dec 2024)
- Changed base path from `/bracodev` to `/`
- Updated `astro.config.mjs` with `base: '/'`
- Updated all internal links across pages and layouts

### Footer Redesign
- Glass effect with backdrop-filter blur
- Centered layout with gradient divider
- Subtle hover transitions

### Mobile Menu
- Hamburger button with animated toggle (X effect)
- Full-screen overlay with glass effect
- Staggered link animations on open
- Auto-close on link click

## CMS (Sveltia)

Access at `/admin`:
- Entry: `public/admin/index.html`
- Config: `public/admin/config.yml`

Currently configured for blog posts only (i18n: es, en).

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
