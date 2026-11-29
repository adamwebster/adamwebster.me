# adamwebster.me

Portfolio site for Adam Webster, built with Next.js, TypeScript and Tailwind CSS.

## Quick start

```shell
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: export the static site to `out/`, then run
  `scripts/fix-export-names.mjs` to correct file names that Windows builds get
  wrong
- `npm run lint`: run ESLint
- `npm run typecheck`: check types
- `npm run format`: run Prettier

## Content

- Site name, description and services: `src/lib/site.ts`
- Work shown on the Work page: `src/lib/projects.ts`, with images in `public/work/`

## Design system

Shared components themed by CSS tokens are in `src/design-system/`; its
`README.md` lists the components and tokens.

## Demos

- `/demos/dashboard/`: subscription dashboard with invented data, held in the
  browser. Code is in `src/demos/dashboard/`; its case study is at
  `/work/saas-dashboard/`.
- `/demos/restaurant/`: website for an invented restaurant, with a menu and a
  booking form that sends nothing. Code is in `src/demos/restaurant/` (hours and
  contact details in `info.ts`, dishes in `menu.ts`); its case study is at
  `/work/restaurant-website/`. The demo pages ask search engines not to index
  them.

## Deploy

The build is a folder of static files (`out/`), so any web server or static
host can serve it. If a demo later needs server code, remove `output: 'export'`
from `next.config.ts` and choose a host that runs Node.

## Earlier versions

The Gatsby site is on `master`. An unfinished Vite rewrite is on
`feature/convert-to-vite`. Both include the older articles and portfolio entries.
