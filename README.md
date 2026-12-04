# Jorge Mejía — Portfolio

Next.js App Router portfolio, "Night Proof". The site is laid out as a press proof printed in halftone. The name is a live dot screen. Each project is printed like the header: its name set in its own screen (lines, dots, squares, diamonds), then its result, story and specs. Light sections are positive proofs printed in cobalt on paper. Set entirely in Geist.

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
- `lib/theme.ts`: light and dark mode. The theme lives on `<html data-theme>`; a script in the layout sets it before paint from the saved choice, else the system setting. `components/ThemeToggle.tsx` is the switch in the nav.
- `lib/presets.ts`: the halftone plates. Each one sets its screen family (dot, line, square, diamond), field, palette and still frame. `masthead` is the header's plate. `forTheme` turns a plate's inks over for light mode (deep blue on paper).
- `components/halftone/renderer.ts`: the two-pass WebGL renderer. It renders the slow field into a small texture, then the halftone screen. An optional text mask prints letters brighter.
- `components/halftone/mask.ts`: draws the real heading into that mask from its live layout, so CSS stays in charge of the type.
- `components/NamePlate.tsx`: a plate that prints a heading in its own screen. The heading is real text over the plate; it turns transparent once the plate prints it. Two variants:
  - `hero`: a full-screen poster. The name is staggered over two lines, the lede and actions sit in a band at its foot, and a slug runs up the margin.
  - `project`: a framed proof inside the grid, with crop marks and the name set at its foot.
- `components/Screen.tsx`: static halftone screens behind sections, drawn once per size on a 2D canvas. They are styled from CSS: `color`, `--cell`, `--angle`, `--ox`/`--oy`/`--reach`/`--squash`, `--from`, `--peak`, `--edge`, `--family`.
- `components/Marks.tsx`: crop marks, registration targets, and Maya dot-and-bar numerals beside each sheet number.
- `components/loop.tsx`: the 25-second loop clock for the plates.
- `components/Odo.tsx`: rolling counters. Each digit is a wheel that turns to its value; `fromZero` rolls up from 0 when it scrolls into view. Used for the run-sheet year, the About figures, shared hours and the live clock.
- `components/Workday.tsx`: "Same workday" in About. Working hours in Guatemala City, Chicago, New York and San Francisco on one clock, one dot per hour, shared hours in cobalt and a live "now" line. Offsets come from the browser, so daylight saving is handled.
- `components/Seal.tsx`: the Contact "OK to print" seal. Rim text on a circle, dotted "OK", turns as the section scrolls (`data-progress`). Contact pairs it with a sign-off slip: status, local time, overlap, languages.
- `components/RunSheet.tsx`: Experience as a press run sheet. A sticky side panel prints the year of the role in focus in halftone dots and lights its lane on a vertical timeline; on phones each role carries its own dotted year.
- `components/ShipLoop.tsx`: "How I ship", walked by scrolling. The section pins on wide screens while the playhead crosses the five steps.
- `components/ScrollFx.tsx`: scroll effects, opted into from markup: `data-reveal` (`up`, `wipe`, `stagger`), `data-stack` (project cards that stick and stack), `data-count` (result figures count up).
- `components/Plate.tsx`, `ShipLoop.tsx`, `Spec.tsx`, `Icon.tsx`, `Clock.tsx`, `CopyEmail.tsx`: the page's parts.
- `app/page.tsx`: the page. `app/globals.css`: tokens and styles, with the design contract at the top.

## Motion and fallbacks

- **Loops:** plates loop slowly and seamlessly every 25 seconds. They run only while on screen in a visible tab.
- **Reduced motion:** plates hold a still frame, and the scroll effects are off.
- **No WebGL:** a plate shows its palette and says why, and its heading shows as plain text.
- **No JavaScript:** the section screens and scroll effects are off, and every section still reads.
