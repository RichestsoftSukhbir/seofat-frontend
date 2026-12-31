'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Tells the drawings inside when to draw themselves (once, `drawn`) and when to move (only while on the screen, `run`). */
export function Live({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = root.current;
    if (!list) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        list.dataset.run = String(entry.isIntersecting);
        if (entry.intersectionRatio > 0.35) list.dataset.drawn = 'true';
      },
      { threshold: [0, 0.4] },
    );
    watch.observe(list);
    return () => watch.disconnect();
  }, []);

  return (
    <ul ref={root} className={`group/live ${className}`}>
      {children}
    </ul>
  );
}
