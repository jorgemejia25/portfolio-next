/** Pastel mesh built from separate blobs so each can sit on its own parallax layer. */
const BLOBS = [
  { cls: 'b1', speed: 0.55 },
  { cls: 'b2', speed: 0.25 },
  { cls: 'b3', speed: -0.15 },
  { cls: 'b4', speed: 0.4 },
];

export function Mesh({ className = '' }: { className?: string }) {
  return (
    <div className={`mesh ${className}`} aria-hidden="true">
      {BLOBS.map((b) => <span key={b.cls} className={`blob ${b.cls}`} data-speed={b.speed} />)}
    </div>
  );
}
