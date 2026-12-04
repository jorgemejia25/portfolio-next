# Jorge Mejía — Portfolio

Next.js App Router portfolio, "Night Signal": each project is a specimen card with a live WebGL halftone plate, its spec rows and its palette. Set entirely in Geist.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` and `npm start` for a production build.

## Where things live

- `lib/content.ts`: every fact on the page: hero specs, case cards, the shipping loop, roles, toolkit, recognition, the Now list (update `NOW_UPDATED` with it) and the colophon.
- `lib/presets.ts`: the halftone plates: screen family (dot, line, square, diamond), field, palette and still frame for each.
- `lib/oklch.ts`: hex to OKLCH for the swatch labels.
- `components/halftone/renderer.ts`: the two-pass WebGL renderer (slow field into a small texture, then the halftone screen).
- `components/loop.tsx`: the 10-second loop clock and the scrubber shared by the plates and the "How I ship" loop.
- `components/Plate.tsx`, `ShipLoop.tsx`, `Spec.tsx`, `Icon.tsx`, `Clock.tsx`, `CopyEmail.tsx`: the page's parts.
- `app/page.tsx`: the page. `app/globals.css`: tokens and styles, with the design contract at the top. Spacing uses one 4px scale (`--s-1`…`--s-9`), one section rhythm (`--section`) and one card padding (`--card-pad`).

## Motion

Plates loop seamlessly every 10 seconds and can be scrubbed or paused. They run only while on screen in a visible tab. With reduced motion they start paused on a still frame, and scrubbing still works. Without WebGL a plate shows its palette and says why.
