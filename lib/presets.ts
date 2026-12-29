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
  /** Field: 0 silk, 1 pulse, 2 flow, 3 rise, 4 ramp (a straight gradient with a slow swell). */
  mode: 0 | 1 | 2 | 3 | 4;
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
  /** Prints the same inks in both themes. */
  fixed?: boolean;
  /** One ink in both themes; only the surface changes. */
  mono?: boolean;
};

export const LOOP_SECONDS = 25;

const SURFACE = '#0B0D12';
/** The header prints in one ink, paper on cobalt (--accent and --on-cobalt in CSS). */
const COBALT = '#1F3FFF';
const PAPER = '#F4F2EA';
const ONE_INK: Preset['palette'] = [COBALT, COBALT, COBALT, COBALT, SURFACE];

export const PRESETS: Record<PresetId, Preset> = {
  masthead: {
    id: 'masthead', name: 'Name Plate', family: 'dot',
    palette: [PAPER, PAPER, PAPER, PAPER, COBALT], bg: COBALT,
    cell: 6, angle: 45, mode: 0, scale: 0.5, warp: 0.9, lo: 0.3, hi: 0.7, seed: [4.6, 2.3],
    fade: [0, 0, 0, 0], still: 2.5, dim: 0, fixed: true,
  },
  night: {
    id: 'night', name: 'Night Signal', family: 'dot',
    palette: ['#D9FBFF', '#47C6FF', '#1F3FFF', '#0F1218', '#08090C'], bg: SURFACE,
    cell: 7, angle: 45, mode: 0, scale: 0.62, warp: 1.5, lo: 0.3, hi: 0.84, seed: [3.1, 7.4],
    fade: [0.14, 0.2, 0, 0], still: 2.5,
  },
  // Project plates: a clean tone ramp in one ink, entering from the right. For mode 4 `seed`
  // is the direction the tone grows in. The names are plain type over them.
  ledger: {
    id: 'ledger', name: 'Ledger Lines', family: 'line', palette: ONE_INK, bg: SURFACE,
    cell: 8, angle: -14, mode: 4, scale: 1, warp: 0, lo: 0.7, hi: 1.25, seed: [1, 0.55],
    fade: [0, 0, 0, 0], still: 4, mono: true,
  },
  pulse: {
    id: 'pulse', name: 'Pulse Dots', family: 'dot', palette: ONE_INK, bg: SURFACE,
    cell: 9, angle: 45, mode: 4, scale: 1, warp: 0, lo: 0.62, hi: 1.15, seed: [1, 0.8],
    fade: [0, 0, 0, 0], still: 1.5, mono: true,
  },
  grid: {
    id: 'grid', name: 'Steel Grid', family: 'square', palette: ONE_INK, bg: SURFACE,
    cell: 9, angle: 0, mode: 4, scale: 1, warp: 0, lo: 0.7, hi: 1.2, seed: [1, 0.55],
    fade: [0, 0, 0, 0], still: 6, mono: true,
  },
  tide: {
    id: 'tide', name: 'Tide Diamond', family: 'diamond', palette: ONE_INK, bg: SURFACE,
    cell: 10, angle: 0, mode: 4, scale: 1, warp: 0, lo: 0.62, hi: 1.2, seed: [0.8, 1],
    fade: [0, 0, 0, 0], still: 7.5, mono: true,
  },
};

/** Day surface and ink: light-mode plates print the preset's blues dark on paper. */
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
  if (theme === 'dark' || p.fixed) return p;
  if (p.mono) return { ...p, bg: DAY_SURFACE };
  const [, c1, c2] = p.palette;
  const stock = DAY_SURFACE;
  return {
    ...p,
    palette: [mix(c2, DAY_INK, 0.55), c2, mix(c1, c2, 0.35), mix(c1, stock, 0.6), stock],
    bg: stock,
    dim: p.dim === undefined ? undefined : p.dim * 0.8,
  };
}
