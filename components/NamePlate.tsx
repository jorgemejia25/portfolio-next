'use client';

import { Fragment, useRef, type CSSProperties } from 'react';
import type { PresetId } from '@/lib/presets';
import { Crop, Reg } from './Marks';
import { Plate } from './Plate';

type Props = {
  preset: PresetId;
  /** The heading, one entry per word; on phones each word takes its own line. */
  words: string[];
  as?: 'h1' | 'h3';
  id: string;
  /** Slug line: left and right. */
  slug: [string, string];
  /** What the plate shows, for assistive tech. */
  label: string;
  className?: string;
};

/**
 * A full-bleed plate that prints a heading in its own halftone screen, with slug, crop and
 * registration marks. The heading stays real text over the plate; once the plate prints it,
 * the text turns transparent (still selectable and read). Without WebGL it shows as type.
 */
export function NamePlate({ preset, words, as: Tag = 'h3', id, slug, label, className }: Props) {
  const name = useRef<HTMLHeadingElement>(null);
  const chars = Math.max(...words.map((w) => w.length));

  return (
    <Plate
      preset={preset}
      className={`name-plate${className ? ` ${className}` : ''}`}
      label={label}
      maskRef={name}
      overlay={
        <div className="name-over wrap" style={{ '--chars': chars } as CSSProperties}>
          <p className="slug meta"><span>{slug[0]}</span><span>{slug[1]}</span></p>
          <Tag id={id} ref={name} className="plate-name">
            {words.map((w, i) => (
              <Fragment key={w}>{i > 0 && ' '}<span data-ink>{w}</span></Fragment>
            ))}
          </Tag>
          <Crop />
          <Reg className="reg-l" />
          <Reg className="reg-r" />
        </div>
      }
    />
  );
}
