// Printer's marks. Decoration only, so every mark is hidden from assistive tech.

/** Crop marks just outside the four corners of the nearest positioned parent. */
export function Crop() {
  return (
    <span className="crop" aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

/** Registration target. */
export function Reg({ className }: { className?: string }) {
  return (
    <svg className={`reg${className ? ` ${className}` : ''}`} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="5.5" />
      <circle cx="10" cy="10" r="2" />
      <path d="M10 0v20M0 10h20" />
    </svg>
  );
}

/**
 * A number written as stacked Maya place values (base 20, highest place on top), e.g. 2026 is
 * 5 · 1 · 6: one bar, one dot, then a dot over a bar.
 */
export function MayaNumber({ n, className }: { n: number; className?: string }) {
  const places: number[] = [];
  let v = n;
  do { places.unshift(v % 20); v = Math.floor(v / 20); } while (v > 0);
  return (
    <span className={`maya-stack${className ? ` ${className}` : ''}`} aria-hidden="true">
      {places.map((d, i) => <Maya key={i} n={d} />)}
    </span>
  );
}

/**
 * Maya numeral, the dot-and-bar count used in Guatemala long before halftone:
 * dots for ones, bars for fives, a shell for zero. Shown beside the Arabic number it repeats.
 */
export function Maya({ n, className }: { n: number; className?: string }) {
  const bars = Math.floor(n / 5);
  const dots = n % 5;
  const shapes: React.ReactNode[] = [];
  let y = 0;
  if (n === 0) {
    shapes.push(<ellipse key="z" cx="8" cy="4" rx="6.5" ry="3.25" fill="none" />);
    shapes.push(<path key="zl" d="M3 4h10" fill="none" />);
    y = 8;
  }
  if (dots) {
    const gap = 16 / dots;
    for (let i = 0; i < dots; i++) shapes.push(<circle key={`d${i}`} cx={gap * (i + 0.5)} cy="1.75" r="1.75" />);
    y = 5;
  }
  for (let i = 0; i < bars; i++) {
    shapes.push(<rect key={`b${i}`} x="0" y={y} width="16" height="2.5" />);
    y += 4.5;
  }
  const h = n === 0 ? 8 : bars ? y - 2 : 3.5;
  return (
    <svg className={`maya${className ? ` ${className}` : ''}`} viewBox={`0 0 16 ${h}`} width="16" height={h} aria-hidden="true">
      {shapes}
    </svg>
  );
}
