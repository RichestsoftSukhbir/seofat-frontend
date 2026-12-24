'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Icon } from '@/site/ui/Icon';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const covers = ['bg-rose text-ink', 'bg-blush text-ink', 'bg-[#7d1040] text-white', 'bg-lime text-ink'];

/** Matchboxes of a night club. Their drawers slide open and show what is inside. */
export function Matchboxes({ title, text, items }: Of<'matchboxes'>) {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-box]', root.current).forEach((box, index) => {
          const late = (index % (matchMedia('(min-width: 64rem)').matches ? 4 : 2)) * 5;
          const scrollTrigger = { trigger: box, start: `top ${88 - late}%`, end: `top ${52 - late}%`, scrub: 0.5 };
          gsap.from(box.querySelector('[data-drawer]'), { yPercent: -100, ease: 'none', scrollTrigger });
          gsap.from(box, { rotation: index % 2 ? 7 : -7, y: 70, ease: 'none', scrollTrigger });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="overflow-clip bg-plum px-3 pt-16 pb-16 text-white md:px-12 lg:pt-24 lg:pb-24 short:pt-20">
      <div className="px-2 md:px-0">
        <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance lg:text-[clamp(3rem,5vw,6rem)]" />
        <p className="mt-4 max-w-[75ch] text-lead text-white/80">{text}</p>
      </div>
      <ul className="mt-9 grid grid-cols-2 gap-x-2.5 gap-y-5 md:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
        {items.map((item, index) => {
          // The second row starts one color later, so equal covers never stand above each other.
          const cover = covers[(index + Math.floor(index / 4)) % covers.length];
          return (
            <li key={item.title} data-box className="group flex flex-col">
              <div className={`relative z-10 flex min-h-32 flex-col justify-between rounded-md p-3 shadow-[0_0.8rem_1.2rem_rgb(0_0_0/0.45)] transition-transform duration-500 group-hover:-translate-y-2 lg:min-h-36 lg:p-5 lg:pr-9 short:min-h-32 ${cover}`}>
                <Icon name={item.icon} className="size-8 lg:size-10" />
                <h3 className="mt-3 font-display text-[clamp(1.125rem,5vw,1.6rem)] leading-[1.12] uppercase lg:text-[clamp(1.35rem,1.7vw,2.1rem)]">{item.title}</h3>
                {/* The strip to strike a match on */}
                <span aria-hidden className="absolute inset-y-0 right-0 w-4 rounded-r-md bg-[radial-gradient(circle,#5b3a3c_30%,#2a181b_32%)] bg-size-[0.3rem_0.3rem] max-lg:hidden" />
              </div>
              <div className="mx-1.5 flex-1 overflow-clip pb-2 lg:mx-3">
                <div data-drawer className="h-full rounded-b-md bg-[linear-gradient(rgb(60_20_40/0.35),transparent_1.2rem),linear-gradient(#fff8f4,#f3e4e2)] px-3 pt-4 pb-3 text-ink shadow-[inset_0_-0.4rem_0_#d9bfbf] lg:px-4 lg:pt-5 lg:pb-5">
                  <p className="text-[0.9375rem] leading-[1.45] lg:text-base lg:leading-normal">{item.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
