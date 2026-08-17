# The Library Coffee Shop

A 4-page marketing site for The Library Coffee Shop, built with Vite + React.
Every component is styled with inline `style={{}}` objects (no CSS framework,
no class-based stylesheet) driven by a shared design-token file.

## Concept

The design borrows the language of a library card catalog: Dewey-Decimal-style
"call numbers" mark each section instead of generic 01/02/03 labels, and the
menu is laid out like index cards. Palette is espresso dark with a copper/crema
accent; type pairs an italic serif (`Fraunces`) for headings with a clean sans
(`Work Sans`) for body copy and a monospace (`Space Mono`) for labels and prices.

## Pages

| Route      | File                  | Purpose                                   |
|------------|-----------------------|--------------------------------------------|
| `/`        | `src/pages/Home.jsx`    | Hero, feature cards, menu preview, promo split |
| `/menu`    | `src/pages/Menu.jsx`    | Filterable "Reading List" menu by category |
| `/about`   | `src/pages/About.jsx`   | Story, timeline, team                     |
| `/contact` | `src/pages/Contact.jsx` | Visit info + reservation form             |

Shared chrome lives in `src/components/Header.jsx` and `Footer.jsx`.
Routing is a small path-based router in `src/App.jsx` — no router library,
just an `<a href>` click interceptor and `history.pushState`.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build to /dist
npm run preview   # preview the production build
```

Requires Node 18+.

## Project structure

```
src/
  assets/          local images (imported directly in components)
  components/
    Header.jsx
    Footer.jsx
  pages/
    Home.jsx
    Menu.jsx
    About.jsx
    Contact.jsx
  theme.js         design tokens: colors, fonts, spacing, buttons
  App.jsx          route table + click-based navigation
  main.jsx         React entry point
  index.css        global reset only (box-sizing, margin, background)
index.html         loads Google Fonts (Fraunces, Work Sans, Space Mono)
```

## Design system (`src/theme.js`)

All colors, fonts, and repeated style objects (buttons, eyebrows, container
widths, call numbers) are centralized in `theme.js` and imported into each
component. Change a value there and it updates everywhere it's used — you
should not need to hunt through individual pages to re-theme the site.

- `color` — palette (background, panel, accent, text tones)
- `font` — font-family stacks for display / body / mono
- `button.primary` / `button.ghost` — shared button styles
- `eyebrow` — small uppercase label style used above headings
- `callNumbers` — the Dewey-style section markers (e.g. `641.3` for coffee)

## Working with images

Two options, depending on the image:

**Local files (`src/assets/`)** — import directly in the component:

```jsx
import aboutHero from "../assets/about-hero.jpg";
// ...
<div style={{ backgroundImage: `url(${aboutHero})` }} />
```

Vite bundles, hashes, and optimizes these at build time. Use this for
photos referenced directly in a component (hero images, team photos, dish
photos).

**Remote URLs** — used as-is in a template string, e.g. the current
placeholder photos from Unsplash. Swap the URL string for your own hosted
image (Cloudinary, S3, etc.) with no code changes needed elsewhere.

**Static/public assets (`public/`)** — for files referenced by a plain
path string rather than imported (favicons, a dynamically-built list of
filenames). Reference as `/filename.ext`; these are not processed by Vite.

## Content

Menu items, timeline entries, team members, and feature copy are plain
JS arrays at the top of each page file — edit those arrays directly to
update content, no markup changes required.

## Responsive behavior

Each page/component that needs a breakpoint (grid columns collapsing on
mobile, nav switching to a hamburger menu) includes a small `<style>` block
with media queries at the bottom, since inline `style` objects can't express
`@media` rules. Everything else — color, spacing, type — stays inline.

## Deployment

This is a static site after `npm run build` — the `/dist` folder can be
deployed to any static host (Netlify, Vercel, GitHub Pages, S3 + CloudFront,
etc.). No server-side code or environment variables are required.
