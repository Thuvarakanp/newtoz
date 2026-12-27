# Newtoz website redesign

React, TypeScript, Vite and Framer Motion, with a small custom CSS system. No UI library.

    npm install
    npm run dev      # local preview
    npm run build    # type check, then build into dist/

Deploying to Vercel: import the repository, or run `npx vercel`. `vercel.json` holds the build settings and cache headers, so nothing needs setting in the dashboard.

- `src/tokens.css` holds every colour, type size and spacing value, in light and dark.
- `src/content.ts` holds all copy, the FAQ and the links into the live newtoz.com portals.
- `src/mascot/` is Tozy: one rig (`Tozy.tsx`), ten poses as data (`poses.ts`), and the flat brand icon.
- `src/art/` is the illustration kit. `Scene.tsx` holds the ten framed scenes; pass `photo` to use a real picture.
- `src/ui/motion.tsx` holds the scroll pieces: stacking panels, growing shape, drifting pictures, word reveals.
- `src/ui/` is the component kit. `src/pages/` is the pages.

The forms check answers but do not call an API. To connect them, replace `setDone(true)` in `src/ui/Auth.tsx`.
Pages have normal addresses (`/student`, `/tutor`, `/parent`), listed in `src/routes.ts`. Older links such as `/?landing=staff` and `/#student` open the matching page.
