'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { CardBack } from '../../parts/CardBack';
import { PlayingCard } from '../../parts/PlayingCard';
import { suitNames } from '../../parts/suits';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Cards along the lower edge that turn around one after the other and spell a word. */
export function CardsScene({ title, text, action, words }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-card]', { y: () => innerHeight * 0.6, rotation: (index) => (index % 2 ? 40 : -40), duration: 1, stagger: 0.07, ease: 'power3.out' });
        gsap.fromTo('[data-turn]', { rotationY: 180 }, { rotationY: 0, duration: 0.75, stagger: 0.12, delay: 0.75, ease: 'power2.inOut' });
        // With the scroll they leave at different speeds.
        gsap.to('[data-leave]', { yPercent: (index) => -18 - ((index * 37) % 50), rotation: (index) => (index % 2 ? 9 : -9), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex min-h-svh flex-col justify-between gap-10 overflow-clip bg-suit bg-[radial-gradient(80%_80%_at_50%_100%,#e02a47,var(--color-suit)_50%,#8d0a1e)] px-3 pt-28 pb-10 md:px-12 lg:pt-[max(6rem,13svh)] lg:pb-[6svh]">
      <Words title={title} text={text} action={action} className="px-2 lg:px-0 [&>p]:max-w-[80ch]" headline="lg:text-[min(6vw,12svh)]" />
      <ul aria-hidden className="grid auto-cols-fr grid-flow-col gap-1.5 lg:mx-auto lg:auto-cols-[min(11.6vw,24svh)] lg:gap-[1.2vw]">
        {words.map((letter, index) => (
          <li key={index} data-leave>
            <div data-card className="aspect-5/7 [perspective:60rem]">
              <div data-turn className="relative size-full [transform-style:preserve-3d]">
                <div className="absolute inset-0 backface-hidden">
                  <PlayingCard letter={letter} suit={suitNames[index % 4]} />
                </div>
                <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] motion-reduce:hidden">
                  <CardBack className="max-lg:rounded-xl max-lg:border-[0.2rem]" />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
