'use client';

import { useEffect, useRef, useState } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { RollingNumber } from '@/site/ui/RollingNumber';
import type { Of } from '../types';

/** Big numbers side by side; the digits roll once they are on screen. */
export function Counters({ title, text, items }: Of<'counters'>) {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setOn(true), { threshold: 0.4 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} className="bg-plum px-5 py-12 text-white md:px-12 lg:py-16">
      {title && (
        <div className="mb-10 text-center lg:mb-14">
          <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
          <p className="mx-auto mt-4 max-w-[84ch] text-lead text-white/80">{text}</p>
        </div>
      )}
      <ul className="flex flex-wrap justify-center gap-x-8 gap-y-7 lg:flex-nowrap lg:justify-between">
        {items.map(({ value, label }, index) => (
          <li key={label} className="w-[calc(50%-1rem)] md:w-auto max-lg:last:odd:text-center max-lg:last:odd:[&>div]:justify-center">
            <div className={`flex font-display text-[clamp(3rem,5.4vw,6.5rem)] leading-[1.1] ${index % 2 ? 'text-white' : 'text-rose'}`}>
              <RollingNumber value={value} on={on} />
            </div>
            <p className={`mt-1 text-white/80 ${title ? 'max-w-[24ch]' : ''}`}>{label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
