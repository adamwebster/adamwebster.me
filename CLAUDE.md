@AGENTS.md

# Project notes

Notes for carrying on work on this site. Written 2026-11-29. See
`README.md` for scripts and layout, and `src/design-system/README.md` for the
design system.

## Goal

- Make the demos (subscription dashboard, online store, restaurant site) look
  better.
- Build a common, token-based React design system that supports all the sites.
  Tokens alone should be able to restyle it for different kinds of site.
- All elements and fields are custom code, with no third-party component
  library. Selects and date fields use our own popups with auto-positioning,
  not the browser's.
- Document every component, with how it works and its props, at
  `/design-system/`.

## Standards for every site

- Every site and demo, new ones included, has a light and dark toggle:
  `ThemeToggle` from the design system. Colours follow the device until the
  visitor chooses. Give each colour both values with `light-dark()`; do not use
  `prefers-color-scheme` queries in CSS.
- The dashboard demo is white-labelled. A brand sets tokens only, so new
  colours there need a value for each brand in `dashboard.css`.

## Focus of the portfolio

Front-end development and building components. Logo and web design are no
longer offered, so don't present them as services.

## Where it stands

- Components are in `src/design-system/`, and the portfolio pages and all
  three demos use them.
- The documentation site is in `src/app/design-system/`. It asks search engines
  not to index it.
- The dashboard has been redesigned. The restaurant has had one restrained
  polish pass.
- The online store uses free Unsplash photos, credited in its case study. It has
  no card fields.

## Left to do

- After launch, send a message from the live contact form and confirm it
  arrives. It worked in development once marked as not spam in Formspree. The
  email address must not appear on the site.
- Further demo polish, if wanted. A bolder redesign has not been tried.
- Test the custom controls with a screen reader, in Safari and Firefox, and on
  a real phone.

## Known limits

- `DatePicker` has no typed entry, and shows US English with weeks starting on
  Sunday.
- `Select` announces `required` but the browser does not enforce it, and
  resetting a form does not reset the custom controls.

## When changing things

- `src/design-system/` is a submodule of the private `adamwebster-ui` repo. This
  repo is public: never copy component source into it. Commit and push component
  changes inside the submodule first, then commit the new submodule version here.
- Before finishing, run `npm run lint`, `npm run typecheck` and
  `npm run test:a11y`, which also builds.
- Change a component, then update its page: examples are separate files in
  `_examples/`, but props and token tables are written by hand.
- A component token that points at a colour must also be set on areas with their
  own colours, such as the restaurant's `.band`.
- Animation class names in a demo's CSS must not match Tailwind utilities. A
  chart class named `grow` once animated the search field.
