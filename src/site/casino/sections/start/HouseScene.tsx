'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { CardBack } from '../../parts/CardBack';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LEAN = 24;
/** Size of one tent: two cards that lean on each other. In parts of the card length. */
const WIDE = 2 * Math.sin((LEAN * Math.PI) / 180);
const HIGH = Math.cos((LEAN * Math.PI) / 180);

type Card = { x: number; y: number; turn: number };
/** From the ground up: three tents, two flat cards on top, two tents, one flat card, one tent. x and y are the middle of each card. */
const cards: Card[] = [3, 2, 1].flatMap((tents, level) => {
  const middle = Array.from({ length: tents }, (_, index) => (index - (tents - 1) / 2) * WIDE);
  const base = -level * HIGH;
  return [
    ...middle.flatMap((x) => [
      { x: x - WIDE / 4, y: base - HIGH / 2, turn: LEAN },
      { x: x + WIDE / 4, y: base - HIGH / 2, turn: -LEAN },
    ]),
    ...middle.slice(1).map((x) => ({ x: x - WIDE / 2, y: base - HIGH, turn: 90 })),
  ];
});

/** A house of cards is built card by card; the scroll turns it around. Every card is held by the ones below it, like pages by links. */
export function HouseScene({ title, text, action }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-card]', { y: '-=420', rotation: '+=160', autoAlpha: 0, duration: 0.85, stagger: 0.09, delay: 0.2, ease: 'power3.out' });
        gsap.fromTo('[data-house]', { rotationY: -38 }, { rotationY: 46, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative flex min-h-svh flex-col overflow-clip bg-suit bg-[radial-gradient(60%_75%_at_76%_55%,#e02a47,var(--color-suit)_50%,#8d0a1e)] px-5 pt-28 pb-10 md:px-12 lg:justify-center lg:pt-24">
      <Words title={title} text={text} action={action} className="lg:max-w-[54vw]" headline="lg:text-[min(5vw,11.5svh)]" />
      <div aria-hidden className="relative mt-8 h-[92vw] [--long:31vw] [perspective:90rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[44vw] lg:[--long:min(15.5vw,27svh)]">
        <div className="absolute bottom-[8%] left-1/2 h-[14%] w-[92%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(50_0_8/0.6),transparent)] lg:bottom-[10%]" />
        <div className="absolute bottom-[15%] left-1/2 [transform-style:preserve-3d] [transform:rotateX(-10deg)] lg:bottom-[17%]">
          <div data-house className="[transform-style:preserve-3d] [transform:rotateY(-38deg)]">
            {cards.map(({ x, y, turn }, index) => (
              <div
                key={index}
                data-card
                style={{ '--x': x, '--y': y, '--turn': `${turn}deg` } as CSSProperties}
                className="absolute size-0 [transform-style:preserve-3d] [transform:translate(calc(var(--long)*var(--x)),calc(var(--long)*var(--y)))_rotate(var(--turn))]"
              >
                {/* The card stands on its edge: seen from the side it is only a line. */}
                <div className="absolute -top-[calc(var(--long)/2)] -left-[calc(var(--long)*0.36)] h-(--long) w-[calc(var(--long)*0.72)] [transform:rotateY(90deg)]">
                  <CardBack className="shadow-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
