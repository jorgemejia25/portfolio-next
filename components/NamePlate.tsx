'use client';

import { Fragment, useRef, type CSSProperties, type ReactNode } from 'react';
import type { PresetId } from '@/lib/presets';
import { Crop, Reg } from './Marks';
import { Plate } from './Plate';

type Props = {
  preset: PresetId;
  /** The heading, one entry per word. */
  words: string[];
  as?: 'h1' | 'h3';
  id: string;
  /** Slug line: left, (optional) middle, right. */
  slug?: ReactNode[];
  /** What the plate shows, for assistive tech. */
  label: string;
  /**
   * `hero`: a full-screen poster, the name staggered over two lines, a band of content at
   * the foot, a printer's loupe and a slug running up the margin.
   * `project`: a framed proof inside the grid, the name set smaller at its foot.
   */
  variant: 'hero' | 'project';
  /** Content printed at the foot of a hero plate. */
  band?: ReactNode;
  /** Text set vertically in the margin of a hero plate. */
  edge?: string;
};

/**
 * A plate that prints a heading in its own halftone screen. The heading stays real text over
 * the plate; once the plate prints it, the text turns transparent (still selectable and
 * read). Without WebGL it shows as type.
 */
export function NamePlate({ preset, words, as: Tag = 'h3', id, slug, label, variant, band, edge }: Props) {
  const name = useRef<HTMLHeadingElement>(null);
  const hero = variant === 'hero';
  const vars = {
    '--chars': Math.max(...words.map((w) => w.length)),
    '--len': words.join(' ').length,
  } as CSSProperties;

  const over = (
    <div className={`name-over${hero ? ' wrap' : ''}`} style={vars}>
      {slug && <p className="slug meta">{slug.map((s, i) => <span key={i}>{s}</span>)}</p>}
      <Tag id={id} ref={name} className="plate-name">
        {words.map((w, i) => (
          <Fragment key={w}>{i > 0 && ' '}<span data-ink>{w}</span></Fragment>
        ))}
      </Tag>
      {band}
      {hero && (
        <>
          <Crop />
          <Reg className="reg-l" />
          <Reg className="reg-r" />
          {edge && <p className="plate-edge meta" aria-hidden="true">{edge}</p>}
        </>
      )}
    </div>
  );

  return (
    <Plate
      preset={preset}
      className={`name-plate plate-${variant}`}
      label={label}
      maskRef={name}
      loupe={hero ? { park: [0.76, 0.44] } : undefined}
      overlay={hero ? over : <>{over}<Crop /></>}
    />
  );
}
