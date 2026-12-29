'use client';

import { Fragment, useRef, type CSSProperties, type ReactNode } from 'react';
import type { PresetId } from '@/lib/presets';
import { Plate } from './Plate';

type Props = {
  preset: PresetId;
  /** The heading, one entry per word. */
  words: string[];
  as?: 'h1' | 'h3';
  id: string;
  /** What the plate shows, for assistive tech. */
  label: string;
  /**
   * `hero`: a full-screen poster on flat cobalt, with a band of content at the head and the
   * name across the foot.
   * `project`: a plate inside the grid, the name in plain type at its foot.
   */
  variant: 'hero' | 'project';
  /** Content printed at the head of a hero plate. */
  band?: ReactNode;
};

/**
 * A plate with a heading over it. The hero prints the heading in its own halftone screen. The heading stays real text over
 * the plate; once the plate prints it, the text turns transparent (still selectable and
 * read). Without WebGL it shows as type.
 */
export function NamePlate({ preset, words, as: Tag = 'h3', id, label, variant, band }: Props) {
  const name = useRef<HTMLHeadingElement>(null);
  const hero = variant === 'hero';
  const vars = {
    '--chars': Math.max(...words.map((w) => w.length)),
    '--len': words.join(' ').length,
  } as CSSProperties;

  const over = (
    <div className={`name-over${hero ? ' wrap' : ''}`} style={vars}>
      <Tag id={id} ref={name} className="plate-name">
        {words.map((w, i) => (
          <Fragment key={w}>{i > 0 && ' '}<span data-ink>{w}</span></Fragment>
        ))}
      </Tag>
      {band}
    </div>
  );

  return (
    <Plate
      preset={preset}
      className={`name-plate plate-${variant}`}
      label={label}
      maskRef={hero ? name : undefined}
      overlay={over}
    />
  );
}
