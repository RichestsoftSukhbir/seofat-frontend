'use client';

import { useRef } from 'react';
import { Button } from '../../Button';
import { FatHeading } from '../../FatHeading';
import { segment, useProgress } from '../../useProgress';
import { scenes } from '../scenes';
import type { CategoryContent } from '../types';

/** Two screens in one: the promise over a loose scene, then the turn once the scene has settled. */
export function Hero({ hero }: { hero: CategoryContent['hero'] }) {
  const root = useRef<HTMLElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const settle = useRef(0);
  const Scene = scenes[hero.scene];

  useProgress(root, (p) => {
    settle.current = segment(p, 0.05, 0.85);
    const out = segment(p, 0.12, 0.38);
    const enter = segment(p, 0.5, 0.78);
    Object.assign(first.current!.style, {
      opacity: 1 - out,
      transform: `translateY(${-90 * out}px)`,
      visibility: out === 1 ? 'hidden' : 'visible',
    });
    Object.assign(second.current!.style, { opacity: enter, transform: `translateY(${60 * (1 - enter)}px)` });
    second.current!.style.setProperty('--f', segment(p, 0.55, 0.92).toFixed(3));
  });

  const layer = 'mx-auto w-full max-w-[82rem] px-5 md:px-10';
  return (
    <section ref={root} className="relative bg-(--base) text-white motion-safe:h-[260svh]">
      <div className="relative flex min-h-svh flex-col overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_70%_70%,var(--soft),transparent)]" />
        <Scene progress={settle} />
        <div ref={first} className={`${layer} relative pt-28 md:pt-36`}>
          <FatHeading as="h1" lines={hero.title} accent="text-lime" max="min(8.5rem, 17svh)" />
          <p className="mt-6 max-w-[44ch] text-lg md:mt-8 md:text-xl">{hero.lead}</p>
          <div className="mt-7">
            <Button>{hero.button}</Button>
          </div>
        </div>
        <div
          ref={second}
          className={`${layer} relative py-16 motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:py-0 motion-safe:pt-28 motion-safe:opacity-0 motion-safe:md:pt-36`}
        >
          <FatHeading as="p" lines={hero.turn.title} accent="text-lime" max="min(7.5rem, 15svh)" />
          <p className="mt-6 max-w-[40ch] text-lg md:text-xl">{hero.turn.text}</p>
        </div>
      </div>
    </section>
  );
}
