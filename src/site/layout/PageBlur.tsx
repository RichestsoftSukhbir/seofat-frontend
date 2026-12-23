'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import GradualBlur from '@/site/ui/GradualBlur';

/** Everything that scrolls in at the bottom of the screen comes out of a soft blur. Off at the very top and the very end of the page, so nothing there stays blurred. */
export function PageBlur() {
  const root = useRef<HTMLDivElement>(null);
  /** Every layer blurs the page behind it again in every frame, so phones get two. */
  const [layers, setLayers] = useState(2);
  useEffect(() => {
    if (innerWidth >= 1024) setLayers(5);
  }, []);

  useEffect(() => {
    let shown: boolean | undefined;
    const update = () => {
      const left = document.documentElement.scrollHeight - innerHeight - scrollY;
      const show = scrollY > innerHeight * 0.25 && left > 80;
      if (show === shown) return;
      shown = show;
      root.current!.style.setProperty('--gradual-blur-reveal', show ? '1' : '0');
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={root} style={{ '--gradual-blur-reveal': 0 } as CSSProperties}>
      {/* Below the header and its menu (z-40 and z-50). */}
      <GradualBlur target="page" height="clamp(3.5rem, 9svh, 5.5rem)" strength={1.2} layers={layers} duration={0} zIndex={30} />
    </div>
  );
}
