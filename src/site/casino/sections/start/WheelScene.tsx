'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { WheelDrawing } from '../../parts/WheelDrawing';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A roulette wheel as wide as the screen rises from below. It spins down when the page opens, and turns with the scroll. */
export function WheelScene({ title, text, action }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-rise]', { yPercent: 45, duration: 1.4, ease: 'power3.out' });
        gsap.from('[data-spin]', { rotation: -500, duration: 4.5, ease: 'power3.out' });
        gsap.from('[data-ball]', { rotation: 1400, duration: 4.2, ease: 'power3.out' });
        gsap.to('[data-turn]', { rotation: 150, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative flex min-h-svh flex-col overflow-clip bg-[radial-gradient(80%_70%_at_50%_100%,#8f0e24,#3a0610_60%,transparent)] px-5 pt-28 md:px-12 lg:pt-[max(6rem,14svh)]">
      <Words center title={title} text={text} action={action} className="mx-auto max-w-[80rem]" headline="lg:text-[min(5.2vw,11svh)]" />
      <div aria-hidden className="relative mt-10 min-h-[38vw] flex-1 max-lg:min-h-[62vw] lg:mt-[4svh] lg:min-h-0">
        <div data-rise className="absolute top-0 left-1/2 size-[130vw] -translate-x-1/2 lg:size-[92vw]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_40%_10%,#7c3526,#2c100c_72%)] shadow-[0_-1rem_6rem_rgb(0_0_0/0.6)]" />
          <div data-turn className="absolute inset-[2.5%]">
            <div data-spin className="size-full will-change-transform">
              <WheelDrawing className="size-full" />
            </div>
            <div data-ball className="absolute inset-0">
              <div className="absolute top-[20.5%] left-1/2 size-[3%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#d9dde6_55%,#8b93a5)] shadow-[0_0.3rem_0.6rem_rgb(0_0_0/0.6)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
