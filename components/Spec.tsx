import type { Spec } from '@/lib/content';
import { swatch } from '@/lib/oklch';

/** Label left, value right: the specimen card's spec rows. */
export function Specs({ items, className }: { items: Spec[]; className?: string }) {
  return (
    <dl className={`specs${className ? ` ${className}` : ''}`}>
      {items.map((s) => (
        <div key={s.label}>
          <dt className="meta">{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Palette stack with hex and OKLCH (lightness, chroma, hue). */
export function Swatches({ palette, name, className }: { palette: readonly string[]; name: string; className?: string }) {
  return (
    <ul className={`swatches${className ? ` ${className}` : ''}`} aria-label={`${name} palette`}>
      {palette.map((hex) => {
        const s = swatch(hex);
        return (
          <li key={hex} style={{ background: hex }} data-light={s.light || undefined}>
            <span className="sw-hex">{s.hex}</span>
            <span className="sw-val meta">{s.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={`pill meta${className ? ` ${className}` : ''}`}>{children}</span>;
}
