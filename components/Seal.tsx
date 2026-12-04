/**
 * The press's sign-off seal: "OK" in the middle (the printer's mark for a proof that may run),
 * the terms around the rim. It turns as the page scrolls. Decoration only; the same facts are
 * in the contact text beside it.
 */
export function Seal({ text, className }: { text: string; className?: string }) {
  return (
    <svg className={`seal${className ? ` ${className}` : ''}`} viewBox="0 0 200 200" aria-hidden="true" data-progress>
      <defs>
        <path id="seal-rim" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        <pattern id="seal-dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.5" cy="2.5" r="1.45" />
        </pattern>
      </defs>
      <g className="seal-turn">
        <circle cx="100" cy="100" r="96" className="seal-ring" />
        <circle cx="100" cy="100" r="62" className="seal-ring" />
        <text className="seal-rim"><textPath href="#seal-rim" textLength="488">{text}</textPath></text>
      </g>
      <text x="100" y="100" className="seal-ok" textAnchor="middle" dominantBaseline="central" fill="url(#seal-dots)">OK</text>
    </svg>
  );
}
