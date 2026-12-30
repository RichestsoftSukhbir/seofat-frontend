'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const beat = (x: number) => `L${x - 9} 70 q2.5 -9 5 0 L${x - 2.4} 70 L${x - 1.4} 78 L${x} 6 L${x + 1.6} 94 L${x + 2.7} 70 L${x + 5} 70 q3 -13 6 0`;

/** A heartbeat runs over the screen. Each beat brings one number. */
export function Pulse({ items }: Of<'pulse'>) {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(-1);
  const places = items.map((_, index) => ((index + 0.5) / items.length) * 100);
  const line = `M0 70 ${places.map(beat).join(' ')} L100 70`;

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const run = { now: 0 };
        gsap.to(run, {
          now: 104,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 78%', end: 'top 12%', scrub: 0.5 },
          onUpdate: () => {
            root.current!.style.setProperty('--now', `${run.now}%`);
            setSeen(places.filter((place) => place < run.now).length - 1);
          },
        });
      });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) setSeen(items.length);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-hidden bg-[linear-gradient(#151923,var(--color-ink))] py-14 text-white motion-reduce:[--now:104%] lg:py-20">
      <dl className="grid px-1 text-center md:px-0" style={{ gridTemplateColumns: `repeat(${items.length},1fr)` }}>
        {items.map(({ value, label }, index) => (
          <div key={label} className={`flex flex-col-reverse justify-end px-1.5 transition-opacity duration-500 ${index <= seen ? '' : 'opacity-25'}`}>
            <dt className="mt-1 text-sm leading-snug text-white/80 md:text-lead">{label}</dt>
            <dd className="mx-auto w-fit font-display text-[clamp(2.4rem,9.4vw,10rem)] leading-[1.1]">
              <RollingNumber value={value} on={index <= seen} />
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden className="relative mt-5 h-28 lg:h-48">
        {['text-white/15', 'text-lime'].map((color, index) => (
          <svg key={color} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className={`absolute inset-0 size-full ${color} ${index ? '[clip-path:inset(-10%_calc(100%-var(--now,0%))_-10%_0)]' : ''}`}>
            {index === 1 && <path d={line} stroke="currentColor" strokeOpacity="0.16" strokeWidth="14" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
            <path d={line} stroke="currentColor" strokeWidth={index ? 3 : 2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        ))}
        <span className="absolute inset-y-0 left-(--now) w-24 -translate-x-full bg-linear-to-r from-transparent to-lime/20" />
      </div>
    </section>
  );
}
