'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Marks its wrapper with `data-play` once it is on screen, so CSS can run a
 * one-time entrance. Content is fully visible until then, and stays that way for
 * reduced motion, no-JS, and full-page captures.
 */
export function Play({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.setAttribute('data-play', '');
      io.disconnect();
    }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(element);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
