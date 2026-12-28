'use client';

import { type CSSProperties, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSteps } from '@/site/ui/useSteps';
import { Suit } from '../parts/Suit';
import { isRed, suitNames } from '../parts/suits';
import type { Of } from '../types';

/**
 * Four giant playing cards, one open at a time. Scrolling deals the next one over it in one quick move,
 * so a card never stays half covered while it is being read.
 */
export function Suits({ title, text, items }: Of<'suits'>) {
  const deck = useRef<HTMLDivElement>(null);
  const { active } = useSteps(deck, items.length);

  return (
    <section className="bg-ink pt-20 text-white lg:pt-28">
      <div className="px-5 md:px-12 lg:flex lg:items-end lg:justify-between lg:gap-[5vw]">
        <RevealHeadline size="heading" lines={[title]} className="lg:max-w-[20ch] lg:shr" />
        <p className="mt-5 max-w-[58ch] text-white/85 lg:mt-0">{text}</p>
      </div>
      <div ref={deck} style={{ '--cards': items.length } as CSSProperties} className="deck:h-[calc(100svh+var(--cards)*42svh)] deck:lg:h-[calc(100svh+var(--cards)*55svh)]">
        <ol className="grid gap-5 overflow-clip px-3 pt-10 pb-20 md:px-12 deck:sticky deck:top-0 deck:h-svh deck:content-start deck:gap-0 deck:pt-20 deck:pb-0 deck:lg:pt-24">
          {items.map((item, index) => {
            const suit = suitNames[index % 4];
            const waiting = index > active;
            // The cards below lie a little askew, so the pile can be seen.
            const place = waiting ? 'deck:translate-y-[110svh] deck:rotate-12' : index === active ? '' : index % 2 ? 'deck:rotate-[1.1deg]' : 'deck:rotate-[-1.1deg]';
            return (
              <li
                key={item.title}
                className={`relative isolate overflow-hidden rounded-3xl bg-cream p-6 max-lg:deck:min-h-[min(46rem,100svh-9rem)] max-lg:[@media(max-height:45rem)]:p-5 shadow-[0_0_2.5rem_rgb(0_0_0/0.35)] md:p-12 lg:flex lg:min-h-[min(44rem,100svh-10rem)] lg:flex-col lg:justify-center short:py-6 deck:[grid-area:1/1] deck:transition-transform deck:duration-700 deck:ease-[cubic-bezier(0.22,1,0.36,1)] ${isRed(suit) ? 'text-suit' : 'text-ink'} ${place}`}
              >
                <div aria-hidden className="absolute -right-16 -bottom-14 -z-10 size-64 opacity-15 md:size-96 md:opacity-100 lg:top-1/2 lg:right-[3vw] lg:bottom-auto lg:mt-[-14vw] lg:size-[28vw]">
                  <Suit name={suit} className={`size-full deck:transition-transform deck:delay-100 deck:duration-1000 deck:ease-[cubic-bezier(0.22,1,0.36,1)] ${waiting ? 'deck:scale-50 deck:-rotate-45' : ''}`} />
                </div>
                <h3 className="max-w-[16ch] font-display text-heading uppercase lg:text-[clamp(2.75rem,min(4.4vw,8.6svh),5.25rem)]">{item.title}</h3>
                <ul className="mt-5 grid gap-2.5 text-ink max-lg:[@media(max-height:45rem)]:mt-3 max-lg:[@media(max-height:45rem)]:gap-1.5 max-lg:[@media(max-height:45rem)]:text-base max-lg:[@media(max-height:45rem)]:leading-snug lg:mt-[min(1.75rem,3svh)] lg:max-w-[52%]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3.5 lg:text-lead">
                      <Suit name={suit} className={`mt-[0.35em] size-4 shr ${isRed(suit) ? 'text-suit' : ''}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
