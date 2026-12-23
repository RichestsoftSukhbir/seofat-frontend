'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { CardBack } from '../../parts/CardBack';
import { PlayingCard } from '../../parts/PlayingCard';
import { suitNames } from '../../parts/suits';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A card table from above, one seat for every name. Every seat gets a card, which turns around. */
export function SeatsScene({ title, text, action, words }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const table = root.current!.querySelector<HTMLElement>('[data-table]')!;
        gsap.from(table, { yPercent: 35, duration: 1, ease: 'power3.out' });
        gsap.utils.toArray<HTMLElement>('[data-card]').forEach((card, index) => {
          const seat = card.closest('li')!;
          gsap
            .timeline({ delay: 0.6 + index * 0.17 })
            .from(card, { x: table.offsetWidth / 2 - seat.offsetLeft, y: table.offsetHeight - seat.offsetTop, rotation: 300, duration: 0.7, ease: 'power2.out' })
            .fromTo(card.firstElementChild, { rotationY: 180 }, { rotationY: 0, duration: 0.6, ease: 'power2.inOut' }, 0.6)
            .from(seat.querySelector('p'), { autoAlpha: 0, y: 14, duration: 0.5 }, 0.8);
        });
        gsap.to('[data-seats]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-clip pt-28 lg:pt-[max(6rem,12svh)]">
      <Words center title={title} text={text} action={action} className="mx-auto px-5 [&>p]:max-w-[90ch]" headline="lg:text-[min(4.5vw,11svh)]" />
      <div aria-hidden className="relative mt-10 min-h-[68vw] flex-1 lg:mt-[4svh] lg:min-h-[17rem]">
        <div data-table className="absolute top-0 left-1/2 h-[150%] w-[150vw] -translate-x-1/2 rounded-[50%_50%_0_0/60%_60%_0_0] border-[1.1rem] border-[#4a1d16] bg-[radial-gradient(70%_80%_at_50%_30%,#17705a,var(--color-felt))] shadow-[inset_0_0_0_0.35rem_#c9b68c,inset_0_1.5rem_3rem_rgb(0_0_0/0.45)] lg:w-[112vw] lg:border-[1.8rem]">
          <ul data-seats className="absolute inset-0">
            {words.map((word, index) => {
              // Seats lie on an arc, higher towards the middle.
              const side = (index / (words.length - 1) - 0.5) * 2;
              return (
                <li
                  key={word}
                  style={{ '--side': side, '--drop': side * side } as CSSProperties}
                  className="absolute top-[calc(6%+var(--drop)*15%)] left-[calc(50%+var(--side)*39vw)] w-[17vw] -translate-x-1/2 text-center lg:top-[calc(6%+var(--drop)*14%)] lg:left-[calc(50%+var(--side)*40vw)]"
                >
                  <div data-card className="mx-auto aspect-5/7 w-[13vw] [perspective:50rem] lg:w-[min(9.5vw,15svh)]">
                    <div style={{ rotate: `${side * 9}deg` }} className="relative size-full [transform-style:preserve-3d]">
                      <div className="absolute inset-0 backface-hidden">
                        <PlayingCard letter={String(index + 1)} suit={suitNames[index % 4]} />
                      </div>
                      <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] motion-reduce:hidden">
                        <CardBack className="max-lg:border-[0.2rem]" />
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 font-display text-[3.5vw] leading-tight uppercase lg:mt-3 lg:text-[min(1.7vw,3.6svh)]">{word}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
