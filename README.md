# Jorge Mejía — Portfolio

Next.js App Router portfolio. Direction B, "Case files": the work leads, in the Añil & grana palette (indigo bands, cochineal-red actions) with Schibsted Grotesk and Fragment Mono.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` and `npm start` for a production build.

## Where things live

- `lib/profile.ts`: the personal sections: About note, Now, How I ship, the quote slot (shown only once set) and the colophon. Update `NOW` and `NOW_UPDATED` as things change.
- `lib/cases.ts`: the four case files, Daury field notes and the toolkit ("used in" links).
- `lib/portrait.ts` and `public/jorge.jpg`: the ASCII and two-tone versions of the portrait, generated from the same crop of the source photo.
- `lib/log.ts`: timeline entries for the Experience section.
- `lib/data.ts`: links, projects and skills that the two files above draw from.
- `lib/ascii.ts`: ASCII frame equations, including the case plates and their develop pass.
- `components/site/`: the page (`Site.tsx`) and its client pieces: header with section marker and live chip, hero case preview, plates, flip clock, overlap band, timeline scrub.
- `app/globals.css`: color tokens and the design contract. `app/site.css`: layout and components.

## Motion

Plates develop from noise as they come into view, the timeline draws in date order, and clocks flip when the minute changes. Everything is readable before any animation runs, nothing animates off screen or in a hidden tab, and reduced motion turns it all off. Theme selection is saved locally; dark is the default.
