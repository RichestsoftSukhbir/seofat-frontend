'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useEffect, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Outside } from '../parts/Outside';
import { Suit } from '../parts/Suit';
import { suitNames } from '../parts/suits';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const looks = ['bg-cream text-ink', 'bg-suit text-white', 'bg-[#232733] text-white', 'bg-lime text-ink'];

/** Big cards that slide over each other. The upper edge of every card stays visible, so the pile grows. */
export function Pile({ title, text, items }: Of<'pile'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card]', root.current);
        cards.forEach((card, index) => {
          // It lies down straight, and gets smaller when the next one comes.
          gsap.from(card, { rotation: index % 2 ? 7 : -7, ease: 'none', scrollTrigger: { trigger: card.parentElement, start: 'top bottom', end: 'top 25%', scrub: 0.4 } });
          const next = cards[index + 1]?.parentElement;
          if (next) gsap.to(card.firstElementChild, { scale: 0.94, ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 20%', scrub: 0.4 } });
        });
      });
    },
    { scope: root },
  );

  // A card that is taller than the space below the header stops earlier, so its last lines can be read.
  useEffect(() => {
    const cards = [...root.current!.querySelectorAll<HTMLElement>('ol > li')];
    const fit = () => cards.forEach((card) => card.style.setProperty('--fit', `${innerHeight - card.offsetHeight - 16}px`));
    const watch = new ResizeObserver(fit);
    cards.forEach((card) => watch.observe(card));
    return () => watch.disconnect();
  }, []);

  return (
    <section ref={root} className="overflow-x-clip bg-ink px-3 pt-20 pb-20 text-white md:px-12 lg:pt-28 lg:pb-28">
      <RevealHeadline size="title" lines={[title]} className="px-2 lg:max-w-[24ch] lg:px-0" />
      {text && <p className="mt-5 max-w-[70ch] px-2 text-white/85 lg:px-0">{text}</p>}
      <ol className="mt-10 grid gap-6 lg:mt-14 lg:gap-10">
        {items.map((item, index) => (
          <li key={item.title} style={{ '--i': index } as CSSProperties} className="motion-safe:sticky motion-safe:top-[min(calc(5.75rem+var(--i)*0.5rem),var(--fit,100svh))]">
            <div data-card className="will-change-transform">
              <article className={`relative grid min-h-[26rem] origin-top content-between gap-6 overflow-hidden rounded-3xl p-6 shadow-[0_-0.6rem_2rem_rgb(0_0_0/0.3)] md:p-10 lg:min-h-[min(34rem,62svh)] lg:p-[3vw] ${looks[index % 4]}`}>
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-display text-[clamp(1.9rem,8vw,3.2rem)] leading-[1.1] text-balance uppercase lg:max-w-[20ch] lg:text-[min(5vw,10svh)]">
                    <Outside href={item.href}>{item.title}</Outside>
                  </h3>
                  <span aria-hidden className="flex shrink-0 items-center gap-2 font-display text-4xl leading-none lg:text-[min(5vw,10svh)]">
                    {index + 1}
                    <Suit name={suitNames[index % 4]} className="size-[0.7em]" />
                  </span>
                </div>
                <div className="relative z-10">
                  <p className="max-w-[72ch] lg:text-[min(1.5rem,3.1svh)] lg:leading-normal">
                    <Rich text={item.text} />
                  </p>
                  {(item.note || item.place) && (
                    <ul className="mt-5 flex flex-wrap gap-2.5 text-base font-semibold">
                      {[item.note, item.place].map((tag) => tag && <li key={tag} className="rounded-full border-2 border-current px-4 py-1.5">{tag}</li>)}
                    </ul>
                  )}
                </div>
                <Suit name={suitNames[index % 4]} className="absolute -right-[4%] -bottom-[22%] h-[85%] rotate-12 opacity-8" />
              </article>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
