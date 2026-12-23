'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Chip } from '../../parts/Chip';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Chips held together by links of a chain. The chain rolls in from the right and is pulled on by the scroll. */
export function ChainScene({ title, text, action }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const chain = root.current!.querySelector<HTMLElement>('[data-chain]')!;
        const chips = gsap.utils.toArray<HTMLElement>('[data-chip]');
        const turn = (way: number) => (way * 360) / (Math.PI * chips[0].offsetWidth);
        gsap.from('[data-enter]', { x: () => innerWidth * 1.1, duration: 1.8, ease: 'power3.out' });
        gsap.from(chips, { rotation: () => turn(innerWidth * 1.1), duration: 1.8, ease: 'power3.out' });
        const way = () => chain.scrollWidth - innerWidth;
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true };
        gsap.to(chain, { x: () => -way(), ease: 'none', scrollTrigger });
        gsap.to('[data-roll]', { rotation: () => -turn(way()), ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex min-h-svh flex-col justify-between gap-10 overflow-clip bg-felt bg-[radial-gradient(75%_75%_at_50%_70%,#14604a,var(--color-felt)_60%,#062219)] pt-28 pb-10 lg:pt-[max(6rem,13svh)] lg:pb-[6svh]">
      <Words title={title} text={text} action={action} className="px-5 md:px-12" headline="lg:text-[min(6.6vw,13svh)]" />
      <div data-enter aria-hidden>
        <ul data-chain className="flex w-max items-center pl-5 [--chip:34vw] will-change-transform md:pl-12 lg:[--chip:min(17vw,31svh)]">
          {Array.from({ length: 9 }, (_, index) => (
            <li key={index} className="relative flex shrink-0 items-center">
              <div data-chip className="size-(--chip)">
                <div data-roll className="size-full drop-shadow-[0_0.8rem_1rem_rgb(0_0_0/0.4)]">
                  <Chip className="size-full" />
                </div>
              </div>
              {index < 8 && <span className="relative z-10 -mx-[calc(var(--chip)*0.12)] h-[calc(var(--chip)*0.26)] w-[calc(var(--chip)*0.5)] rounded-full border-[calc(var(--chip)*0.055)] border-cream shadow-[0_0.4rem_0.8rem_rgb(0_0_0/0.4),inset_0_0.3rem_0.6rem_rgb(0_0_0/0.35)]" />}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
