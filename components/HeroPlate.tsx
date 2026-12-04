'use client';

import { useRef } from 'react';
import { PRESETS, familyName } from '@/lib/presets';
import { Crop, Reg } from './Marks';
import { Plate } from './Plate';

/**
 * The masthead: the page title printed as a live dot screen. The h1 stays real text laid over
 * the plate; once the plate prints it, the text turns transparent (still selectable and read).
 */
export function HeroPlate({ first, last }: { first: string; last: string }) {
  const name = useRef<HTMLHeadingElement>(null);
  const p = PRESETS.masthead;

  return (
    <Plate
      preset="masthead"
      className="hero-plate"
      label={`${first} ${last}, printed as a ${familyName(p.family).toLowerCase()}`}
      maskRef={name}
      overlay={
        <div className="hero-over wrap">
          <p className="slug meta">
            <span>Plate 00 · {p.name}</span>
            <span>{familyName(p.family)} {p.angle}° · {p.cell} px · 10 s loop</span>
          </p>
          <h1 id="hero-h" ref={name} className="hero-name">
            <span data-ink>{first}</span> <span data-ink>{last}</span>
          </h1>
          <Crop />
          <Reg className="reg-l" />
          <Reg className="reg-r" />
        </div>
      }
    />
  );
}
