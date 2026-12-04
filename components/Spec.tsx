import type { Spec } from '@/lib/content';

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


export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={`pill meta${className ? ` ${className}` : ''}`}>{children}</span>;
}
