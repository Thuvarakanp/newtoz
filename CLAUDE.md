# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing site and design-system prototype for Newtoz, a Sri Lankan tuition platform. React 19, TypeScript, Vite and Framer Motion with hand-written CSS; no UI library, router package or backend.

## Commands

    npm install
    npm run dev        # local preview
    npm run build      # tsc --noEmit, then vite build into dist/
    npm run preview    # serve dist/
    npx tsc --noEmit   # type check only

There is no linter and no test suite. `axe-core` and `playwright-core` are dev dependencies, but nothing in the repo uses them yet.

## Architecture

**Routing** is a hash lookup in `src/main.tsx`. A hash matching a key of `pages` (`#student`, `#tutor`, `#parent`, `#design-system`) renders that page; any other hash renders Home and scrolls to the element with that id (`#how`, `#questions`), so page keys must not clash with Home section ids. Adding a page means adding to both `pages` and `titles`. Old newtoz.com links (`/?landing=staff`) are mapped by `legacy`, used only when there is no hash.

**Role names differ from the live site.** The code says `tutor`; the live site's URLs say `staff` (landing) and `teacher` (authRole). `liveUrl()` in `src/content.ts` and `legacy` in `main.tsx` translate.

**Auth** is a single sheet owned by `App`. Pages receive an `auth` setter and open it with `auth({ role, signup })`. Field lists and validation (`check`) are in `src/ui/Auth.tsx`. Submitting only validates; to connect an API, replace `setDone(true)`, and also remove the "design prototype, nothing is sent" messages there.

**Content and visuals are joined by array index.** Most copy is in `src/content.ts` (some headlines and leads are inline in the pages, `Frame.tsx` and `Auth.tsx`), while the scene, shape and colour for each item sit in parallel arrays in the pages: `look`, `stepLook` and `stepShape` in `Home.tsx`; `tones`, `sScenes` and `pLook` in `Roles.tsx`; `.pin0`–`.pin4` in `site.css` for tutor features. Adding or reordering `shelf`, `journeys` or the `*Features` lists requires the matching change there, and the type checker does not catch a missing entry.

**Illustration** has three layers:
- `src/mascot/Tozy.tsx` is one SVG rig. A pose is data in `poses.ts` (limb and trunk paths, eyes, legs, prop), so add poses there rather than drawing new SVGs. Its colours are the `--tz-*` variables in `tozy.css`, overridden per scene and theme in `site.css`.
- `src/art/Scene.tsx` composes a background, a Tozy pose and an optional foreground on an 800×600 stage. Passing `photo` and `alt` swaps in a real picture. It also defines the `shapes` family.
- `src/art/Art.tsx` holds standalone objects (cloud, star, book and so on).

**Scroll effects** (`Stack`, `Bloom`, `Drift`, `Rows`, `Words`) are in `src/ui/motion.tsx`, shared by all pages.

`#design-system` (`src/pages/Kit.tsx`) shows the components, poses and scenes. Poses, scenes and shapes appear there automatically; colours, objects and motion specs are listed by hand.

## Styling

- `src/tokens.css` holds colours, type sizes and spacing. Dark mode overrides the semantic variables (`--page`, `--panel`, `--head`, `--text`…) under `:root[data-mode=dark]`, so use those rather than brand colours for surfaces and text. Scenes, `tozy.css` and the page visual arrays use literal hex values, so a brand colour change must be made there too.
- Import order matters: `tokens`, `base`, `site`, `kit`. `site.css` deliberately overrides some `base.css` rules (for example `.cork`), so check both before changing a selector.
- The theme is saved in `localStorage` under `lms_theme`.

## Conventions to preserve

- Every animation needs a reduced-motion state: `useReducedMotion()` in components, a media query in CSS. Home's "Pause motion" button sets `data-still="on"` on `<html>`, which pauses CSS animations; JS-driven loops must check it themselves (see `Face` in `Home.tsx`).
- Claims in `content.ts` were taken from the public newtoz.com pages. Do not invent product facts or figures.
- `vite.config.ts` uses `base: './'`, so the build works from any subpath; keep asset URLs relative.
- `vercel.json` has no SPA rewrite on purpose: routing is by hash, so only `/` is ever requested. If real paths (`/student`) are added, add a rewrite and change `base` to `/`, or assets will 404 on nested paths.
