# Design rules

Direction: Apple product pages (Apple Card in particular). Big, tight, bold type; white tiles; one pastel spectrum.
Process and anti-slop checks follow the UIZZE `ui-design` skill; neutrals come from UIZZE's measured Apple design system.

## Type
- One family. `-apple-system` / SF Pro Display + Text on Apple devices, Inter (optical sizing on) elsewhere. SF is never self-hosted.
- Display: weight 700, line-height ~1.0, tracking −0.035em to −0.05em. Body: 17px / 1.47, tracking −0.022em.
- No serif, no mono, no uppercase eyebrows.

## Color
- Neutrals: `#FFFFFF`, `#F5F5F7`, `#1D1D1F`, `#6E6E73`, `#86868B`, lines `#D2D2D7`.
- Spectrum `#A35CFF → #EC5FA8 → #FF8A3D`: gradient text on the lead word of a statement, results numbers and the closing line. Pastel version for the hero/contact mesh, the award band and project covers.
- Links blue (`#0066CC`, dark `#2997FF`). Buttons are neutral pills (`#1D1D1F`, inverted in dark). Green dot only for "US hours open".

## Shape
- Radius: pill (buttons, segmented control) / 28px (tiles, panels, modal) / 14px (inner frames).
- Tiles: white with a soft shadow on white; gray `#F5F5F7` panels for interactive groups.
- Only the nav is translucent.

## Components
- Highlight tile: lead in gradient, rest in black, source line, `+` opens a modal with the CV line.
- Work: accordion on the left, browser + phone frames on the right showing a typographic cover (not screenshots). On mobile the frames move inside the open item.
- Experience: segmented control with arrow-key support.

## Content
Every claim comes from the CV (`lib/content.ts`). No invented metrics, clients or testimonials.
