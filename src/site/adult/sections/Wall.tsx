'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { scrollToY } from '@/site/layout/SmoothScroll';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Degrees from one card to the next. */
const step = 18.6;

/** A curved wall of tall photo cards around you. The scroll turns it, so every card comes to the middle once. */
export function Wall({ title, text, items }: Of<'wall'>) {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger>(undefined);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const wall = root.current!.querySelector<HTMLElement>('[data-wall]')!;
        const place = { at: 0 };
        const show = () => {
          // Every card rests in the middle for a moment before the wall goes on.
          const card = Math.round(place.at);
          const off = (place.at - card) * 2;
          const at = card + (off ** 3) / 2;
          wall.style.setProperty('--turn', `${at * step}deg`);
          root.current!.querySelectorAll<HTMLElement>('[data-shade]').forEach((shade) => (shade.style.opacity = String(Math.min(0.5, Math.abs(Number(shade.dataset.shade) - at) * 0.3))));
        };
        const tween = gsap.fromTo(place, { at: -0.3 }, { at: items.length - 0.7, ease: 'none', onUpdate: show, scrollTrigger: { trigger: '[data-hold]', start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
        trigger.current = tween.scrollTrigger;
        show();
        return () => (trigger.current = undefined);
      });
    },
    { scope: root },
  );

  // On computers the title stands over the held wall, which leaves as much room as the title needs.
  const intro = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const watch = new ResizeObserver(() => root.current?.style.setProperty('--intro', `${intro.current!.offsetHeight}px`));
    watch.observe(intro.current!);
    return () => watch.disconnect();
  }, []);

  const go = (index: number) => {
    const held = trigger.current;
    if (held) scrollToY(held.start + ((index + 0.3) / (items.length - 0.4)) * (held.end - held.start));
  };
  // The last two cards also stand before the first, and the first two after the last, so the wall never ends.
  // They are added in the browser, so search engines read every text once.
  const [ends, setEnds] = useState(false);
  useEffect(() => setEnds(true), []);
  const count = items.length;
  const cards = Array.from({ length: count + 4 }, (_, place) => ({ item: items[(place - 2 + count) % count], index: place - 2, copy: place < 2 || place > count + 1 })).filter(({ copy }) => ends || !copy);

  return (
    <section ref={root} className="bg-ink text-white">
      <div className="px-5 pt-16 md:px-12 lg:pointer-events-none lg:pt-25 lg:text-center lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:z-10 lg:motion-safe:-mb-[100svh] lg:motion-safe:h-svh short:pt-22">
        <div ref={intro}>
          <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="text-balance max-lg:text-[clamp(2.75rem,11vw,5rem)] lg:text-[min(4.2vw,8.2svh)]" />
          <p className="mt-3 text-white/80 lg:text-lead short:text-base">{text}</p>
        </div>
      </div>
      <div data-hold className="motion-safe:h-[360svh] motion-safe:lg:h-[420svh]">
        <div className="flex flex-col overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh lg:text-center lg:motion-safe:pt-[calc(6.25rem+var(--intro,9rem))] short:motion-safe:pt-[calc(5.5rem+var(--intro,9rem))]">
          {/* --w: width of a card. The wall is a circle of 3.15 times that width; its nearest point lies in the screen. */}
          <div className="grid flex-1 place-items-center [--w:min(76vw,24rem)] md:max-lg:[--w:30rem] motion-safe:[perspective:75rem] motion-reduce:px-5 motion-reduce:py-10 md:motion-reduce:px-12 lg:[--w:min(25vw,42svh)] max-lg:items-start max-lg:pt-22">
            <ul data-wall className="motion-safe:relative motion-safe:h-[min(80svh,40rem)] md:max-lg:motion-safe:h-[min(80svh,54rem)] motion-safe:w-(--w) motion-safe:transform-3d motion-safe:[transform:translateZ(calc(var(--w)*3.15))_rotateY(var(--turn,0deg))] motion-reduce:grid motion-reduce:gap-5 motion-reduce:md:grid-cols-2 motion-reduce:lg:grid-cols-4 lg:motion-safe:h-[min(63svh,46rem)] short:motion-safe:h-[61svh]">
              {cards.map(({ item, index, copy }) => (
                <li
                  key={index}
                  aria-hidden={copy || undefined}
                  onClick={() => go(gsap.utils.clamp(0, items.length - 1, index))}
                  style={{ '--angle': `${-index * step}deg` } as React.CSSProperties}
                  className={`${copy ? 'motion-reduce:hidden' : ''} group flex flex-col overflow-hidden rounded-3xl bg-[#222735] text-left backface-hidden motion-safe:absolute motion-safe:inset-0 motion-safe:cursor-pointer motion-safe:[transform:rotateY(var(--angle))_translateZ(calc(var(--w)*-3.15))]`}
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden motion-reduce:aspect-4/3 motion-reduce:flex-none">
                    <img src={item.image} alt="" width={760} height={1000} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#222735] to-transparent" />
                  </div>
                  <div className="p-5 pt-1 lg:min-h-[41%] lg:p-6 lg:pt-1 short:p-5 short:pt-0">
                    <h3 className="font-display text-[1.9rem] leading-[1.08] uppercase transition-colors duration-300 group-hover:text-lime lg:text-[clamp(1.5rem,2.1vw,2.6rem)]">{item.title}</h3>
                    <p className="mt-2 text-base leading-normal text-white/80 lg:text-[clamp(0.9375rem,1.05vw,1.1875rem)]"><Rich text={item.text} /></p>
                  </div>
                  <span aria-hidden data-shade={index} className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
