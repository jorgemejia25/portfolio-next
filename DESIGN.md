# Design rules

Direction: Apple product pages (Apple Card in particular). Big, tight, bold type; white tiles; one pastel spectrum.
Process and anti-slop checks follow the UIZZE `ui-design` skill; neutrals come from UIZZE's measured Apple design system.
Scale, rhythm and CTA rules follow the apple.com language guide in `s1gmamale1/apple-design-skills` and Apple's published stylesheets (headline 80–96px, weight 600–700, tracking about −0.015em).

## Type
- One family. `-apple-system` / SF Pro Display + Text on Apple devices, Inter (optical sizing on) elsewhere. SF is never self-hosted.
- Display: weight 700, line-height ~1.05, tracking −0.02em to −0.03em (Inter needs a little more than SF's −0.015em). Body: 17px / 1.47.
- No serif, no mono, no uppercase eyebrows.

## Color
- Neutrals: `#FFFFFF`, `#F5F5F7`, `#1D1D1F`, `#6E6E73`, `#86868B`, lines `#D2D2D7`.
- Spectrum `#A35CFF → #EC5FA8 → #FF8A3D`: gradient text on the lead word of a statement, results numbers and the closing line. Pastel version for the hero/contact mesh, the award band and project covers.
- One primary pill per section in Apple blue `#0071E3`; everything else is a link with a chevron (`#0066CC`, `#2997FF` on dark). Green dot only for "US hours open".
- Section rhythm: white hero → gray highlights → white work → black chapter (statement + experience) → gray specs → white contact → gray footer. Never two equal backgrounds in a row.

## Shape
- Radius: pill (buttons, segmented control) / 28px (tiles, panels, modal) / 14px (inner frames).
- Tiles: white with a soft shadow on white; gray `#F5F5F7` panels for interactive groups.
- Only the nav is translucent: transparent over the hero, frosted once the page scrolls.

## Components
- Highlight tile: lead in gradient, rest in black, source line, `+` opens a modal with the CV line.
- Work: accordion on the left, a gradient cover (name, category, year, domain) on the right; no device frames. On mobile the cover sits inside the open item.
- Header: Apple product-page hero, little text: eyebrow ("Full stack engineer"), the name as H1, one gradient tagline, one blue pill + one chevron link. Nav shows three links on desktop (all sections in the mobile menu).
- Contact: one dark card with the pitch and a live world clock (Guatemala, New York, San Francisco, plus US 9–5 on one bar), then three facts with line icons.
- Statement: one paragraph that brightens line by line as it crosses the middle of the screen (CSS scroll timeline, static when unsupported or with reduced motion).
- Experience: segmented control with arrow-key support.
- Footer: Apple-style columns (sections, work, elsewhere, contact), 12px.

## Content
Every claim comes from the CV (`lib/content.ts`). No invented metrics, clients or testimonials.

## Motion
Scroll-linked and reversible (CSS `animation-timeline: view()` behind `html.sda`, IntersectionObserver fallback), ease-out on scroll, springs (`linear()`) only for UI. All of it is off with reduced motion.
- Hero materializes on load (blur + rise, 80ms stagger; fill `backwards` so parallax can take over), recedes (scale + fade) as you leave it; the mesh drifts slowly.
- Section titles wipe up; bento tiles grow into place; the 40% ring draws its value.
- The page darkens into the black chapter; the statement lights up line by line.
- The work cover drifts slightly; the contact card scales into view.
- Parallax: a damped (lerped) scroll value moves `[data-speed]` layers with `translate3d` only. Hero layers separate as you leave (lower layers lag more, so they never collide); the hero and contact meshes are four blobs at different depths; highlight text, the ring, the statement, the work cover title and the world clock each sit on their own depth.
- Spec rows rise one by one.
- No horizontal marquees or infinite badge strips.
- Containers that hold scroll-linked children use `overflow: clip`, never `hidden` (hidden creates a scroller and breaks `view()`).
