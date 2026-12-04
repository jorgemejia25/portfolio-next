/**
 * Draws the text of `source` (white on black) at the same place it sits over `canvas`, so the
 * halftone can print it. Reads the live layout and font, so CSS stays in charge of the type.
 * Parts marked `data-ink` are drawn one by one; otherwise the whole element is one line.
 */
export async function drawMask(source: HTMLElement, canvas: HTMLCanvasElement) {
  const box = canvas.getBoundingClientRect();
  const w = Math.max(2, Math.round(box.width));
  const h = Math.max(2, Math.round(box.height));
  const cs = getComputedStyle(source);
  const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  try {
    await document.fonts.load(font, source.textContent ?? '');
  } catch {
    // Fall back to whatever face is ready; the mask is decoration over real text.
  }

  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.font = font;
  ctx.textBaseline = 'alphabetic';
  if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing;
  // A slight blur lets edge cells print part-size dots, so letters keep their curves.
  ctx.filter = 'blur(1.2px)';

  const parts = source.querySelectorAll<HTMLElement>('[data-ink]');
  for (const el of parts.length ? Array.from(parts) : [source]) {
    const r = el.getBoundingClientRect();
    const text = el.textContent ?? '';
    const m = ctx.measureText(text);
    // Baseline inside the element's line box: half-leading, then the ascent. For inline parts
    // the box is the content area, so this reduces to top + ascent.
    const content = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
    const y = r.top - box.top + (r.height - content) / 2 + m.fontBoundingBoxAscent;
    ctx.fillText(text, r.left - box.left, y);
  }
  return out;
}
