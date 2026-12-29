import type { CSSProperties } from 'react';

// A band of parallel lines that runs down the stem of a J and around its hook.
const LINES = 9;
const PITCH = 42;
const STEM = 560;
const RADIUS = 200;
const TURN = 416;
const TIP = 316;

const path = (i: number) => {
  const d = (i - (LINES - 1) / 2) * PITCH;
  const r = RADIUS + d;
  return `M${STEM + d} -10V${TURN}A${r} ${r} 0 0 1 ${STEM + d - 2 * r} ${TURN}V${TIP}`;
};

/** Lines that carry a moving pulse: [line, seconds per run, seconds of head start]. */
const PULSES = [[1, 7, 0], [3, 9, 4], [4, 6, 2.5], [6, 8, 6], [8, 10, 1]] as const;

/** The header's J. It draws itself on load, then short pulses run along it. Decoration only. */
export function Monogram() {
  return (
    <svg className="mono" viewBox="-22 0 764 836" preserveAspectRatio="xMaxYMin meet" aria-hidden="true" fill="none">
      {Array.from({ length: LINES }, (_, i) => (
        <path key={i} className="mono-line" d={path(i)} pathLength={1} style={{ '--i': i } as CSSProperties} />
      ))}
      {PULSES.map(([i, s, lead]) => (
        <path key={i} className="mono-pulse" d={path(i)} pathLength={1} style={{ '--s': `${s}s`, '--lead': `${-lead}s` } as CSSProperties} />
      ))}
    </svg>
  );
}
