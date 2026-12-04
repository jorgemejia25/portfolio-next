import type { CSSProperties } from 'react';

const DIGITS = '0123456789'.split('');

/**
 * A number set like a press counter: each digit is a wheel that rolls to its value, so a
 * changing value (a year, a clock) turns over instead of swapping. With `fromZero`, the
 * wheels start at 0 and roll up once the number scrolls into view. Readers get the plain value.
 */
export function Odo({ value, className, fromZero }: { value: string; className?: string; fromZero?: boolean }) {
  const chars = [...value];
  return (
    <span className={`odo${className ? ` ${className}` : ''}`} data-odo={fromZero ? 'zero' : ''}>
      <span className="sr-only">{value}</span>
      <span className="odo-face" aria-hidden="true">
        {chars.map((ch, i) => {
          // Keyed from the right, so units stay units when the length changes.
          const key = chars.length - i;
          if (!/\d/.test(ch)) return <span key={key} className="odo-c">{ch}</span>;
          return (
            <span key={key} className="odo-d" style={{ '--d': Number(ch), '--i': i } as CSSProperties}>
              <span className="odo-s">{DIGITS.map((n) => <span key={n}>{n}</span>)}</span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
