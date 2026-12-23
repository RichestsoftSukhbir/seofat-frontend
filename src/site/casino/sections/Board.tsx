'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Outside } from '../parts/Outside';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** The board of a card room: number, big name, place and price, text. Number and tags flap over when a row comes in; lime fills the row under the mouse. */
export function Board({ title, text, items }: Of<'board'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-row]', root.current).forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: 'top 84%' } })
            .from(row.querySelectorAll('[data-flap]'), { rotationX: -100, transformOrigin: '50% 0%', autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)' })
            .from(row.querySelectorAll('[data-in]'), { yPercent: 105, duration: 0.8, ease: 'power3.out' }, 0)
            .from(row.querySelector('[data-text]'), { x: 60, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, 0.15);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-[linear-gradient(var(--color-ink),var(--color-felt)_30%)] pt-16 pb-20 text-white lg:pt-24 lg:pb-28">
      <div className="px-5 md:px-12">
        <RevealHeadline size="title" lines={[title]} className="lg:max-w-[20ch]" />
        {text && <p className="mt-5 max-w-[80ch] text-white/85">{text}</p>}
      </div>
      <ol className="mt-10 border-b-2 border-white/20 lg:mt-14">
        {items.map((item, index) => (
          <li key={item.title} data-row className="group relative isolate border-t-2 border-white/20 px-5 py-7 transition-colors duration-400 hover:text-ink md:px-12 lg:py-[2.2vw]">
            <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-lime transition-transform duration-400 ease-out group-hover:scale-y-100" />
            <div className="grid gap-4 [perspective:60rem] lg:grid-cols-[5.5vw_1.1fr_1.25fr] lg:items-center lg:gap-[2.5vw]">
              <span data-flap aria-hidden className="grid h-14 w-12 place-items-center rounded-lg bg-black/45 font-display text-3xl text-lime shadow-[inset_0_-1px_0_rgb(255_255_255/0.2)] lg:h-[6.2vw] lg:w-[5.5vw] lg:rounded-xl lg:text-[3.6vw]">
                {index + 1}
              </span>
              <div>
                <h3 className="overflow-clip font-display text-[clamp(2.1rem,10vw,3.6rem)] leading-[1.12] uppercase lg:text-[min(4vw,5.5rem)]">
                  <span data-in className="block">
                    <Outside href={item.href}>{item.title}</Outside>
                  </span>
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2 text-base font-semibold">
                  {[item.note, item.place].map((tag) => tag && <li key={tag} data-flap className="rounded-md bg-black/45 px-3 py-1.5 text-white">{tag}</li>)}
                </ul>
              </div>
              <p data-text className="lg:text-[clamp(1.05rem,1.35vw,1.4rem)] lg:leading-normal">
                <Rich text={item.text} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
