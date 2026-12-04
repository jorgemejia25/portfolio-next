// Halftone plates. Each is a 25-second seamless loop: a slow field (domain-warped noise),
// screened through one of four halftone families and colored by a five-step palette.
// Every palette stays in the night-blue world so the collection reads as one set.

export type Family = 'dot' | 'line' | 'square' | 'diamond';
export type PresetId = 'masthead' | 'night' | 'ledger' | 'pulse' | 'grid' | 'tide';

export type Preset = {
  id: PresetId;
  name: string;
  family: Family;
  /** lightest → darkest, the plate's inks. */
  palette: [string, string, string, string, string];
  /** Surface the plate fades into, so it sits flush. */
  bg: string;
  /** Screen cell in CSS px and screen angle in degrees. */
  cell: number;
  angle: number;
  /** Field: 0 silk, 1 pulse, 2 flow, 3 rise. */
  mode: 0 | 1 | 2 | 3;
  scale: number;
  warp: number;
  /** Contrast window on the field. */
  lo: number;
  hi: number;
  seed: [number, number];
  /** Fade toward bg at top, bottom, left, right, as fractions of the plate. */
  fade: [number, number, number, number];
  /** Frame shown when motion is reduced. */
  still: number;
  /** With a text mask: how much of the field shows outside the letters. */
  dim?: number;
  /** How far the field travels per loop (default 0.13); lower is slower. */
  drift?: number;
};

export const LOOP_SECONDS = 25;

const FAMILY_NAME: Record<Family, string> = {
  dot: 'Dot Screen', line: 'Line Screen', square: 'Square Screen', diamond: 'Diamond Screen',
};
export const familyName = (f: Family) => FAMILY_NAME[f];

const SURFACE = '#0B0D12';
/** Page stock: name plates print full-bleed onto it. */
const STOCK = '#060709';

export const PRESETS: Record<PresetId, Preset> = {
  masthead: {
    id: 'masthead', name: 'Name Plate', family: 'dot',
    palette: ['#D9FBFF', '#47C6FF', '#1F3FFF', '#0F1218', '#060709'], bg: STOCK,
    cell: 7, angle: 45, mode: 0, scale: 0.85, warp: 1.3, lo: 0.3, hi: 0.86, seed: [4.6, 2.3],
    fade: [0.06, 0.24, 0, 0], still: 2.5, dim: 0.2,
  },
  night: {
    id: 'night', name: 'Night Signal', family: 'dot',
    palette: ['#D9FBFF', '#47C6FF', '#1F3FFF', '#0F1218', '#08090C'], bg: SURFACE,
    cell: 7, angle: 45, mode: 0, scale: 0.62, warp: 1.5, lo: 0.3, hi: 0.84, seed: [3.1, 7.4],
    fade: [0.14, 0.2, 0, 0], still: 2.5,
  },
  ledger: {
    id: 'ledger', name: 'Ledger Lines', family: 'line',
    palette: ['#E6EBFF', '#8EA2FF', '#3447F2', '#11131F', '#08090E'], bg: SURFACE,
    cell: 6, angle: -14, mode: 2, scale: 0.8, warp: 1.3, lo: 0.3, hi: 0.84, seed: [11.2, 2.6],
    fade: [0.14, 0, 0, 0], still: 4.0, dim: 0.24, drift: 0.05,
  },
  pulse: {
    id: 'pulse', name: 'Pulse Dots', family: 'dot',
    palette: ['#E4FFFB', '#7ADFE8', '#1C8CD8', '#0E1619', '#070B0D'], bg: SURFACE,
    cell: 6, angle: 30, mode: 1, scale: 0.75, warp: 1.3, lo: 0.24, hi: 0.86, seed: [5.7, 1.9],
    fade: [0.14, 0, 0, 0], still: 1.5, dim: 0.24, drift: 0.05,
  },
  grid: {
    id: 'grid', name: 'Steel Grid', family: 'square',
    palette: ['#EEF4FA', '#A8C4DE', '#3B6CAA', '#12161D', '#090B0E'], bg: SURFACE,
    cell: 6, angle: 0, mode: 3, scale: 0.7, warp: 1.4, lo: 0.3, hi: 0.86, seed: [8.3, 4.4],
    fade: [0.14, 0, 0, 0], still: 6.0, dim: 0.24, drift: 0.05,
  },
  tide: {
    id: 'tide', name: 'Tide Diamond', family: 'diamond',
    palette: ['#E1F2FF', '#5FB4F5', '#1F5BEA', '#0D1420', '#070A10'], bg: SURFACE,
    cell: 7, angle: 0, mode: 0, scale: 0.66, warp: 1.6, lo: 0.3, hi: 0.86, seed: [2.2, 9.9],
    fade: [0.14, 0, 0, 0], still: 7.5, dim: 0.24, drift: 0.05,
  },
};

/** Day stock and ink: light-mode plates print the preset's blues dark on paper. */
const DAY_STOCK = '#F2F4F7';
const DAY_SURFACE = '#E8ECF1';
const DAY_INK = '#0E1B3D';

const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
};

/**
 * The preset as the active theme prints it. In light mode the ramp turns over: the fullest
 * cells take a deep version of the preset's blue, the faintest fade toward the paper.
 */
export function forTheme(p: Preset, theme: 'dark' | 'light'): Preset {
  if (theme === 'dark') return p;
  const [, c1, c2] = p.palette;
  const stock = p.bg === STOCK ? DAY_STOCK : DAY_SURFACE;
  return {
    ...p,
    palette: [mix(c2, DAY_INK, 0.55), c2, mix(c1, c2, 0.35), mix(c1, stock, 0.6), stock],
    bg: stock,
    dim: p.dim === undefined ? undefined : p.dim * 0.8,
  };
}
