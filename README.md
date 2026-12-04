# Jorge Mejía — Portfolio

Next.js App Router portfolio, "Night Proof". The site is laid out as a press proof printed in halftone. The name is a live dot screen. Each project is a plate with crop marks, a slug line, its spec rows and its inks. Light sections are positive proofs printed in cobalt on paper. Set entirely in Geist.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` and `npm start` for a production build.

## Where things live

- `lib/content.ts`: every fact on the page:
  - hero copy
  - sheet standfirsts
  - projects, with their result figures
  - the shipping loop
  - roles
  - toolkit
  - recognition
  - the Now list (update `NOW_UPDATED` with it)
  - the colophon
- `lib/presets.ts`: the halftone plates. Each one sets its screen family (dot, line, square, diamond), field, palette and still frame. `masthead` is the name plate.
- `lib/oklch.ts`: hex to OKLCH for the ink labels.
- `components/halftone/renderer.ts`: the two-pass WebGL renderer. It renders the slow field into a small texture, then the halftone screen. An optional text mask prints letters brighter.
- `components/halftone/mask.ts`: draws the real `<h1>` into that mask from its live layout, so CSS stays in charge of the type.
- `components/HeroPlate.tsx`: the name plate. The `<h1>` is real text over the plate; it turns transparent once the plate prints it.
- `components/Screen.tsx`: static halftone screens behind sections, drawn once per size on a 2D canvas. They are styled from CSS: `color`, `--cell`, `--angle`, `--ox`/`--oy`/`--reach`, `--from`, `--peak`, `--edge`, `--family`.
- `components/Marks.tsx`: crop marks, registration targets, and the Maya dot-and-bar numerals beside each sheet number.
- `components/loop.tsx`: the 10-second loop clock and the scrubber, shared by the plates and the "How I ship" loop.
- `components/Plate.tsx`, `ShipLoop.tsx`, `Spec.tsx`, `Icon.tsx`, `Clock.tsx`, `CopyEmail.tsx`: the page's parts.
- `app/page.tsx`: the page. `app/globals.css`: tokens and styles, with the design contract at the top.

## Motion and fallbacks

- **Loops:** plates loop seamlessly every 10 seconds and can be scrubbed or paused. They run only while on screen in a visible tab.
- **Reduced motion:** plates start paused on a still frame, and scrubbing still works.
- **No WebGL:** a plate shows its palette and says why, and the name shows as plain text.
- **No JavaScript:** the section screens are not drawn, and every section still reads.
