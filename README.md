# adamwebster.me

Portfolio site for Adam Webster, built with Next.js, TypeScript and Tailwind CSS.

## Quick start

The components are in a private repository, added here as a git submodule, so
building the site needs access to it:

```shell
git submodule update --init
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
- `npm run test:a11y`: build, then run the accessibility tests (below)
- `npm run format`: run Prettier

## Content

- Site name, role and description: `src/lib/site.ts`
- Work shown on the Work page: `src/lib/projects.ts`, with images in `public/work/`.
  They are screenshots; `npm run screenshots` takes them again.

## Contact form

The form on the home page sends messages through a form service, so no email
address appears on the site. To turn it on:

1. Create a form with a service such as Formspree.
2. Put its address in `contactEndpoint` in `src/lib/site.ts`.
3. Build, then send a test message from the live site.

While `contactEndpoint` is empty, the form shows only in `npm run dev` and is
left out of the built site. The hidden `_gotcha` field is Formspree's spam trap;
check the equivalent if you use another service.

## Design system

The shared components, themed by CSS tokens, are not part of this repository.
They are private, and appear at `src/design-system/` as a submodule. Their
documentation pages are public, in `src/app/design-system/`.

After pulling, run `git submodule update` to match the version of the components
that the site expects. To change a component, commit and push inside
`src/design-system/` first, then commit the site.

## Demos

- `/demos/dashboard/`: subscription dashboard with invented data, held in the
  browser: overview, customers, billing, reports (with CSV export) and settings.
  It shows white labelling: the brands are listed in
  `src/demos/dashboard/brands.ts` and coloured by the `.brand-*` rules in
  `src/app/demos/dashboard/dashboard.css`. Code is in `src/demos/dashboard/`; its
  case study is at `/work/saas-dashboard/`.
- `/demos/store/`: online store for an invented shop, with filters, product
  pages, a cart kept in the browser and a checkout that sends nothing. Code is in
  `src/demos/store/` (products and delivery prices in `products.ts`); its case
  study is at `/work/online-store/`.
- `/demos/restaurant/`: website for an invented restaurant, with a menu and a
  booking form that sends nothing. Code is in `src/demos/restaurant/` (hours and
  contact details in `info.ts`, dishes in `menu.ts`); its case study is at
  `/work/restaurant-website/`. The demo pages ask search engines not to index
  them.

## Accessibility tests

`npm run test:a11y` builds the site and tests it in Microsoft Edge:

- `tests/pages.spec.ts` runs [axe](https://github.com/dequelabs/axe-core) on
  every page, in light and dark colours, at desktop and phone widths, and checks
  that nothing scrolls sideways. It also checks form errors, an open list,
  calendar and dialog.
- `tests/keyboard.spec.ts` uses the forms and custom controls from the keyboard.
- `tests/dashboard.spec.ts` works through billing, reports and settings in the
  dashboard demo.
- `tests/dialog.spec.ts` checks that dialogs open from their button, return to
  it, and stay still when reduced motion is requested.
- `tests/store.spec.ts` filters the shop, fills the cart and checks out.
- `tests/theme.spec.ts` checks the light and dark toggle on every site.
- `tests/brands.spec.ts` runs axe on each dashboard brand in light and dark.

The tests block every request that leaves the computer, so the contact form is
never sent. They do not replace trying the site with a screen reader, in Safari
and Firefox, and on a real phone.

On a computer without Edge, change `channel` in `playwright.config.ts`.

## Deploy

The build is a folder of static files (`out/`), so any web server or static
host can serve it. If a demo later needs server code, remove `output: 'export'`
from `next.config.ts` and choose a host that runs Node.

To publish over SSH, create `.env.deploy` (it is not committed):

```shell
DEPLOY_HOST=user@example.com
DEPLOY_DIR=/path/to/the/folder/the/web/server/serves
```

Then, from an up-to-date `master`:

- `npm run deploy -- --dry-run`: build and list what differs from the live site
- `npm run deploy`: check, build, upload and switch the live site
- `npm run deploy -- --rollback`: swap back to the previous version

The upload goes to `<folder>-next` and is swapped in once complete. The version
it replaces is kept as `<folder>-previous`. The script needs `bash`, `ssh` and
`rsync`, and asks before changing anything on the server.

### On Windows

The script runs inside WSL, which needs `ssh` and `rsync`. If your default WSL
system has no `bash`, such as the one Docker installs, name another in
`.env.deploy`:

```shell
DEPLOY_WSL=Ubuntu-22.04
```

Node does not have to be installed in WSL: the Windows one builds the site. SSH
keys are read from WSL, so without one there you are asked for your password.
