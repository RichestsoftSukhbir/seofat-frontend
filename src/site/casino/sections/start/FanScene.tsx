'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { Suit } from '../../parts/Suit';
import { isRed, suitNames } from '../../parts/suits';
import type { SceneProps } from './Start';
import { Words } from './Words';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A hand of cards, one for every name. It opens when the page starts and further with the scroll. */
export function FanScene({ title, text, action, words }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const last = words.length - 1;

  useGSAP(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', narrow: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const [half, open] = conditions!.wide ? [40, 50] : [30, 42];
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]');
        const angle = (index: number, most: number) => (index / last - 0.5) * 2 * most;
        gsap.from('[data-hand]', { yPercent: 70, duration: 1.1, ease: 'power3.out' });
        gsap.fromTo(cards, { rotation: 0 }, { rotation: (index) => angle(index, half), duration: 1.5, delay: 0.35, ease: 'elastic.out(1,0.75)' });
        gsap.fromTo('[data-more]', { rotation: 0 }, { rotation: (index) => angle(index, open - half), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="flex min-h-svh flex-col overflow-clip bg-[radial-gradient(75%_80%_at_70%_100%,#8f0e24,#3a0610_55%,transparent)] px-5 pt-28 md:px-12 lg:relative lg:justify-center lg:pt-24 lg:pb-10">
      <Words title={title} text={text} action={action} className="lg:max-w-[50vw]" headline="lg:text-[min(5.2vw,12svh)]" />
      <div data-hand aria-hidden className="relative mx-auto mt-auto h-[88vw] w-full [--w:30vw] lg:absolute lg:right-[1vw] lg:bottom-0 lg:h-[80svh] lg:w-[44vw] lg:[--w:min(14.5vw,27svh)]">
        {words.map((word, index) => {
          const suit = suitNames[index % 4];
          return (
            <div key={word} data-more className="absolute bottom-[calc(var(--w)*-0.2)] left-1/2 h-0 w-0 lg:bottom-[calc(var(--w)*-0.1)]">
              <div data-card style={{ '--lean': `${(index / last - 0.5) * 80}deg` } as CSSProperties} className="absolute bottom-0 left-0 h-0 w-0 [transform:rotate(var(--lean))]">
                <div className={`absolute bottom-[calc(var(--w)*0.55)] -left-[calc(var(--w)/2)] h-[calc(var(--w)*1.5)] w-(--w) rounded-xl bg-cream shadow-[-0.3rem_0_0.9rem_rgb(0_0_0/0.35)] ${isRed(suit) ? 'text-suit' : 'text-ink'}`}>
                  <Suit name={suit} className="absolute top-[4%] left-[5%] size-[14%]" />
                  <span className="absolute top-[18%] left-[4%] font-display text-[calc(var(--w)*0.115)] leading-none whitespace-nowrap uppercase [writing-mode:vertical-rl]">{word}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
