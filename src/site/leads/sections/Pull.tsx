'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** One photo with a magnet on its own color. When you arrive, the magnet pulls the cards in from the left and they snap into place, every second one a little lower. Nothing is held, and the headline can be read at once. */
export function Pull({ title, text, image, color, items, action }: Of<'pull'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ wide: '(min-width: 64rem) and (prefers-reduced-motion: no-preference)', small: '(max-width: 63.99rem) and (prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', root.current);
        gsap.from('[data-photo]', { xPercent: 7, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '[data-photo]', start: 'top 80%' } });
        if (conditions!.wide) {
          // The card next to the magnet comes first.
          gsap.from(cards, { x: () => -innerWidth, rotation: -10, duration: 0.95, ease: 'back.out(1.15)', stagger: { each: 0.09, from: 'end' }, scrollTrigger: { trigger: '[data-cards]', start: 'top 88%' } });
          return;
        }
        cards.forEach((card) => gsap.from(card, { x: () => -innerWidth, rotation: -5, duration: 0.8, ease: 'back.out(1.1)', scrollTrigger: { trigger: card.parentElement, start: 'top 92%' } }));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} style={{ '--wall': color } as CSSProperties} className="relative isolate overflow-clip bg-(--wall) px-3 pt-16 pb-14 text-ink md:px-12 lg:pt-24 lg:pb-20">
      <div className="px-2 md:px-0 lg:flex lg:min-h-[min(54svh,31vw)] lg:max-w-[45vw] lg:flex-col lg:items-start lg:justify-center lg:pb-[5svh]">
        <RevealHeadline size="title" accent="text-[#8f0d17]" lines={[title]} className="text-balance max-md:text-[clamp(2.6rem,11.4vw,4.5rem)] lg:text-[min(5vw,10svh)]" />
        <p className="mt-4 max-w-[46ch] text-lead font-medium">{text}</p>
        {action && (
          <Button href={action.href} tone="ink" className="mt-6">
            {action.label}
          </Button>
        )}
      </div>
      <img data-photo src={image} alt="" loading="lazy" decoding="async" className="-z-10 aspect-[3/2] object-cover max-lg:-mx-3 max-lg:mt-2 max-lg:w-[calc(100%+1.5rem)] max-lg:max-w-none max-lg:[mask-image:linear-gradient(transparent,#000_14%,#000_82%,transparent)] md:max-lg:-mx-12 md:max-lg:w-[calc(100%+6rem)] lg:absolute lg:top-0 lg:right-0 lg:w-[min(60vw,118svh)] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(90deg,transparent,#000_26%),linear-gradient(#000_72%,transparent)]" />
      <ul data-cards className="grid gap-2.5 max-lg:mt-1 md:grid-cols-2 lg:grid-cols-5 lg:gap-[1.1vw]">
        {items.map((item, index) => (
          <li key={item.title} className="lg:even:translate-y-[3.5svh]">
            <div data-card className="h-full rounded-3xl bg-white p-5 lg:p-[1.5vw]">
              <h3 className="flex items-baseline gap-3 font-display text-[1.6rem] leading-[1.12] uppercase lg:block lg:text-[min(1.9vw,2.4rem)]">
                <span aria-hidden className="lg:mb-[1.4svh] lg:block">
                  {index + 1}
                </span>
                {item.title}
              </h3>
              <p className="mt-2 leading-normal lg:text-[max(1rem,min(1.12vw,1.25rem))]">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
