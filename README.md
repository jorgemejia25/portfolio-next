# Jorge Mejía — Portfolio

Next.js App Router portfolio, "Night Proof". The site is laid out as a press proof printed in halftone. The header is the name in plain type, centred over a slow wave of cobalt light behind fluted glass. Each project opens with its name in plain type over a one-ink gradient in its own screen (lines, dots, squares, diamonds), then its result, story and specs. Light sections are positive proofs printed in cobalt on paper. Set entirely in Geist.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` and `npm start` for a production build.

## Where things live

- `lib/content.ts`: every fact on the page:
  - hero copy
  - sheet standfirsts
  - projects, each with one result
  - the shipping loop
  - roles
  - toolkit
  - education
  - the Now list (update `NOW_UPDATED` with it)
- `lib/theme.ts`: light and dark mode. The theme lives on `<html data-theme>`; a script in the layout sets it before paint from the saved choice, else the system setting. `components/ThemeToggle.tsx` is the switch in the nav.
- `lib/presets.ts`: the halftone plates. Each one sets its screen family (dot, line, square, diamond), field, palette and still frame. `forTheme` turns a plate's inks over for light mode (deep blue on paper).
- `components/halftone/renderer.ts`: the two-pass WebGL renderer. It renders the slow field into a small texture, then the halftone screen.
- `components/FlutedLight.tsx`: the header's background, a 2D canvas. Rib width and bend are constants at the top; its colours are `--deep` and `--crest` on `.hero`.
- `components/NamePlate.tsx`: a project's halftone plate with its name in plain type.
- `components/Screen.tsx`: static halftone screens behind sections, drawn once per size on a 2D canvas. They are styled from CSS: `color`, `--cell`, `--angle`, `--ox`/`--oy`/`--reach`/`--squash`, `--from`, `--peak`, `--edge`, `--family`.
- `components/loop.tsx`: the 25-second loop clock for the plates.
- `components/Workday.tsx`: "Same workday" in About. Working hours in Guatemala City, Chicago, New York and San Francisco on one clock, one dot per hour, shared hours in cobalt and a live "now" line. Offsets come from the browser, so daylight saving is handled.
- Contact: local time, overlap and languages sit beside the email.
- `components/Odo.tsx`: rolling counters. Each digit is a wheel that turns to its value; `fromZero` rolls up from 0 when it scrolls into view. Used for the timeline year, shared hours and the live clock.
- `components/ShipLoop.tsx`: "How I ship", walked by scrolling. The section pins on wide screens while the playhead crosses the five steps.
- `components/ScrollFx.tsx`: scroll effects, opted into from markup: `data-reveal` (`up`, `wipe`, `stagger`), `data-stack` (project cards that stick and stack), `data-count` (result figures count up).
- `components/RunSheet.tsx`: Experience with a sticky timeline. The panel prints the start year of the role in focus in halftone dots and lights its lane; on phones each role carries its own year.
- `components/Plate.tsx`, `Spec.tsx`, `Icon.tsx`, `Clock.tsx`, `CopyEmail.tsx`: the page's parts.
- `app/page.tsx`: the page. `app/globals.css`: tokens and styles, with the design contract at the top.

## Motion and fallbacks

- **Loops:** plates loop slowly and seamlessly every 25 seconds. They run only while on screen in a visible tab.
- **Reduced motion:** plates hold a still frame, and the scroll effects are off.
- **No WebGL:** a plate shows its palette and says why, and its heading shows as plain text.
- **No JavaScript:** the section screens are off, and every section still reads.
