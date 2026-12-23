'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { DieCube } from '../../parts/DieCube';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Two dice are thrown in from the right, bounce and stay lying. The scroll rolls them on. */
export function DiceScene({ title, text, action }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-die]').forEach((die, index) => {
          const cube = die.querySelector('[data-cube]')!.firstElementChild!;
          gsap
            .timeline({ delay: 0.15 + index * 0.18 })
            .from(die, { x: () => innerWidth * 0.5, duration: 1.7, ease: 'power2.out' }, 0)
            .from(die.querySelector('[data-hop]'), { y: () => -innerHeight * 0.75, duration: 1.7, ease: 'bounce.out' }, 0)
            .from(cube, { rotationX: 720, rotationY: index ? -540 : 630, duration: 1.8, ease: 'power2.out' }, 0);
          const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 };
          gsap.to(die.querySelector('[data-roll]'), { x: () => (index ? -0.2 : -0.34) * innerWidth, y: () => innerHeight * 0.12, ease: 'none', scrollTrigger });
          gsap.to(die.querySelector('[data-cube]'), { rotationY: '-=200', rotationX: '-=160', ease: 'none', scrollTrigger });
        });
      });
    },
    { scope: root },
  );

  const die = 'aspect-square w-(--die)';
  return (
    <div ref={root} data-light-start className="relative flex min-h-svh flex-col overflow-clip bg-cream bg-[radial-gradient(50%_60%_at_80%_60%,#fffaf0,transparent)] px-5 pt-28 pb-10 text-ink md:px-12 lg:justify-center lg:pt-24">
      <Words light title={title} text={text} action={action} className="lg:max-w-[54vw]" headline="lg:text-[min(5vw,11.5svh)]" />
      <div aria-hidden className="relative mt-10 h-[70vw] [--die:32vw] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[42vw] lg:[--die:min(16vw,30svh)]">
        {[
          { place: 'top-[4%] left-[8%] lg:top-[24%] lg:left-[4%]', turn: '[transform:rotateX(-24deg)_rotateY(-32deg)]' },
          { place: 'top-[42%] left-[52%] lg:top-[48%] lg:left-[50%]', turn: '[transform:rotateX(-28deg)_rotateY(118deg)]' },
        ].map(({ place, turn }) => (
          <div key={place} data-die className={`absolute ${place}`}>
            <div data-roll className={die}>
              <div className="absolute top-[88%] -left-[12%] h-[34%] w-[130%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(60_10_16/0.42),transparent)]" />
              <div data-hop className="size-full [perspective:75rem]">
                <div data-cube className={`size-full [transform-style:preserve-3d] ${turn}`}>
                  <DieCube />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
