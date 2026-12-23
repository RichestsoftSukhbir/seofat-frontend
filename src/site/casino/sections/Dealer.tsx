'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Suit } from '../parts/Suit';
import { isRed, suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const back =
  'grid place-items-center rounded-2xl border-[0.45rem] border-cream bg-ink bg-[repeating-linear-gradient(45deg,rgb(183_255_60/0.16)_0_1px,transparent_1px_0.8rem),repeating-linear-gradient(-45deg,rgb(183_255_60/0.16)_0_1px,transparent_1px_0.8rem)] shadow-[0_0.8rem_2rem_rgb(0_0_0/0.45)]';

const Logo = () => <img src="/assets/images/seo-fat.svg" alt="" className="w-[78%] rounded-lg bg-ink p-2" />;

/**
 * The way of the throwing hand from the deck to the point where it lets go, and the same for the card, as part of the width of both hands.
 * Measured in the photo the hands were cut from (width 1560).
 */
const SLIDE = { x: 0.238, y: 0.328 };

/**
 * A dealer deals with the scroll: one hand takes a card from the deck and throws it. The SEOFAT side flies over the table, lands and turns around to one point.
 * Computers: side by side. Phones: on one pile, so every card is big enough to read.
 */
export function Dealer({ title, lead, text, items }: Of<'dealer'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', phone: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, (context) => {
        const { wide } = context.conditions!;
        const deck = root.current!.querySelector<HTMLElement>('[data-deck]')!;
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', root.current);
        gsap.set(cards, { autoAlpha: 0 });
        /** Middle of an element, measured inside the held screen, without its own movement. */
        const middle = (element: HTMLElement) => {
          let [x, y] = [element.offsetWidth / 2, element.offsetHeight / 2];
          for (let at: HTMLElement | null = element; at && !at.hasAttribute('data-table'); at = at.offsetParent as HTMLElement | null) {
            x += at.offsetLeft;
            y += at.offsetTop;
          }
          return { x, y };
        };
        const table = { trigger: root.current, invalidateOnRefresh: true };
        const [hands, holding, throwing] = ['hands', 'holding', 'throwing'].map((name) => root.current!.querySelector<HTMLElement>(`[data-${name}]`)!);
        const slide = (way: 'x' | 'y') => SLIDE[way] * hands.offsetWidth;

        gsap.fromTo([holding, throwing], { yPercent: -115 }, { yPercent: 0, ease: 'none', stagger: 0.15, scrollTrigger: { ...table, start: 'top 75%', end: 'top 18%', scrub: 0.4 } });

        const timeline = gsap.timeline({ scrollTrigger: { ...table, start: 'top 25%', end: 'bottom bottom', scrub: 0.5 } });
        cards.forEach((card, index) => {
          const at = 0.8 + index;
          const lean = wide ? 0 : [-5, 4, -2, 6, 0][index % 5];
          /** Where the card leaves the deck, seen from its own place on the table. */
          const from = (way: 'x' | 'y') => middle(deck)[way] - middle(card)[way];
          const small = () => deck.offsetWidth / card.offsetWidth;
          timeline
            // The hand reaches for the deck, slides the top card out and lets go.
            .to(throwing, { x: () => -slide('x'), y: () => -slide('y'), rotation: 0, duration: 0.36, ease: 'power1.inOut' }, at - 0.4)
            .set(card, { autoAlpha: 1, zIndex: 20 + index }, at)
            .fromTo(card, { x: () => from('x'), y: () => from('y'), scale: small, rotation: 16 }, { x: () => from('x') + slide('x'), y: () => from('y') + slide('y'), rotation: -8, duration: 0.26, ease: 'power1.in' }, at)
            .to(throwing, { x: 0, y: 0, duration: 0.26, ease: 'power1.in' }, at)
            .to(throwing, { rotation: wide ? 6 - index * 3 : 4, duration: 0.14, ease: 'power2.out' }, at + 0.26)
            .fromTo(holding, { rotation: 0 }, { keyframes: { rotation: [0, -1.6, 0] }, duration: 0.4, immediateRender: false }, at)
            .to(card, { x: 0, y: 0, scale: 1, rotation: (index % 2 ? 360 : -360) + lean, duration: 0.68, ease: 'power2.out' }, at + 0.26)
            .fromTo(card.querySelector('[data-turn]'), { rotationY: 180 }, { rotationY: 0, duration: 0.55, ease: 'power1.inOut' }, at + 0.6);
        });
        timeline.to({}, { duration: 0.7 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-[#2b050c] text-white motion-safe:h-[330svh] motion-safe:lg:h-[360svh]">
      <div data-table className="flex min-h-svh flex-col justify-center gap-5 overflow-clip bg-[radial-gradient(75%_80%_at_50%_30%,#8f0e24,#4a0813_60%,#2b050c)] px-3 pt-[calc(var(--hands)*0.82-0.5rem)] pb-8 [--hands:19rem] motion-safe:sticky motion-safe:top-0 md:px-12 md:[--hands:30rem] lg:gap-[3svh] lg:pt-24 lg:[--hands:min(38vw,60svh)] max-md:[@media(max-height:46rem)]:gap-3 max-md:[@media(max-height:46rem)]:pb-4 max-md:[@media(max-height:46rem)]:[--hands:13rem]">
        {/* No box of its own in the stacking order: the cards fly between the two hands. */}
        <div data-hands aria-hidden className="pointer-events-none absolute inset-x-0 top-[calc(var(--hands)*0.1-0.5rem)] mx-auto aspect-1560/1120 w-(--hands)">
          <img data-holding src="/assets/images/casino/deck-hand.avif" alt="" width={568} height={872} loading="lazy" decoding="async" className="absolute top-[-15.2%] left-0 z-10 w-[45.5%] origin-top will-change-transform" />
          <img data-throwing src="/assets/images/casino/throw-hand.avif" alt="" width={656} height={1032} loading="lazy" decoding="async" className="absolute top-[-15.2%] left-[47.4%] z-40 w-[52.6%] origin-top will-change-transform" />
          <div data-deck className="absolute top-[calc(39.1%*1560/1120-15.1%*7/5*1560/1120/2)] left-[calc(30.6%-15.1%/2)] aspect-5/7 w-[15.1%]" />
        </div>
        <div className="grid gap-y-2.5 px-2 lg:h-[calc(var(--hands)*0.76-6rem)] lg:grid-cols-[1fr_calc(var(--hands)*0.92)_1fr] lg:items-center lg:gap-[2vw] lg:px-0">
          {lead && <p className="text-lead font-semibold lg:text-[min(1.9rem,3.9svh)] lg:leading-tight">{lead}</p>}
          {title && <RevealHeadline size="title" accent="text-white" lines={[title]} className="max-lg:text-balance max-md:text-[clamp(1.9rem,9.4vw,3.25rem)] max-md:[@media(max-height:46rem)]:text-[1.85rem] lg:text-[min(4.3vw,10svh)]" />}
          <p className="max-w-[60ch] max-md:text-[0.9375rem] max-md:leading-snug max-md:[@media(max-height:46rem)]:text-sm lg:col-start-3 short:text-base">{text}</p>
        </div>
        <ol className="grid justify-center gap-4 md:max-lg:motion-reduce:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:gap-[1.2vw]">
          {items.map((item, index) => {
            const suit = suitNames[index % 4];
            return (
              <li
                key={item.title}
                data-card
                style={{ zIndex: 10 - index }}
                className="relative aspect-5/7 max-md:[@media(max-height:46rem)]:aspect-auto max-md:[@media(max-height:46rem)]:h-[max(15rem,100svh-24rem)] max-md:[@media(max-height:46rem)]:w-[82vw] w-[min(76vw,(100svh-30.5rem)/1.4,24rem)] md:w-[min((100svh-43rem)/1.4,24rem)] [perspective:70rem] will-change-transform max-lg:motion-safe:col-start-1 max-lg:motion-safe:row-start-1 max-lg:motion-reduce:aspect-auto lg:w-full"
              >
                <div data-turn className="relative size-full [transform-style:preserve-3d]">
                  <div className="@container relative flex size-full flex-col overflow-hidden rounded-2xl bg-cream p-5 text-ink max-md:[@media(max-height:46rem)]:p-4 shadow-[0_0.8rem_2rem_rgb(0_0_0/0.45)] backface-hidden 2xl:p-7">
                    <Suit name={suit} className={`size-8 shrink-0 max-md:[@media(max-height:46rem)]:size-6 2xl:size-11 ${isRed(suit) ? 'text-suit' : ''}`} />
                    <h3 className={`mt-4 max-md:[@media(max-height:46rem)]:mt-2 font-display text-[min(12.8cqw,2.6rem)] max-md:[@media(max-height:46rem)]:text-[1.5rem] leading-[1.1] uppercase ${isRed(suit) ? 'text-suit' : ''}`}>{item.title}</h3>
                    <p className="mt-3 max-md:[@media(max-height:46rem)]:mt-1.5 text-[clamp(1rem,7.6cqw,1.45rem)] max-md:[@media(max-height:46rem)]:text-base leading-snug">{item.text}</p>
                    <Suit name={suit} className={`absolute -right-6 -bottom-6 size-28 rotate-180 opacity-10 ${isRed(suit) ? 'text-suit' : ''}`} />
                  </div>
                  <div aria-hidden className={`${back} absolute inset-0 backface-hidden [transform:rotateY(180deg)] motion-reduce:hidden`}>
                    <Logo />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
