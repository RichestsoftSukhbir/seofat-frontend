'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** The front of a door: two panels, a plate with the name and a round knob. */
function Leaf({ name, upright }: { name: string; upright: boolean }) {
  return (
    <span aria-hidden className="absolute inset-0 grid grid-rows-[1fr_1.6fr] gap-3 rounded-[inherit] bg-[linear-gradient(100deg,#4d1238,#6f1a4d_45%,#3f0e2f)] p-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] backface-hidden lg:gap-5 lg:p-4">
      <span className="rounded-lg shadow-[inset_0_2px_10px_rgb(0_0_0/0.55),0_1px_0_rgb(255_255_255/0.12)] max-lg:hidden" />
      <span className="rounded-lg shadow-[inset_0_2px_10px_rgb(0_0_0/0.55),0_1px_0_rgb(255_255_255/0.12)] max-lg:row-span-2" />
      <span className={`absolute inset-0 grid place-items-center lg:bottom-[16%] font-display text-3xl text-blush uppercase ${upright ? 'lg:text-[min(2.6vw,3rem)] lg:[writing-mode:vertical-rl] lg:rotate-180' : ''}`}>{name}</span>
      <span className="absolute top-1/2 right-4 max-lg:-translate-y-1/2 lg:top-[88%] size-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#ffb3c9_45%,#8c3b57)] shadow-[0_3px_6px_rgb(0_0_0/0.6)]" />
    </span>
  );
}

/** A corridor. Computers: six doors in a row, the scroll opens one after the other. Phones: every door opens as it comes by. */
export function Doors({ title, text, items }: Of<'doors'>) {
  const root = useRef<HTMLElement>(null);
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (max-width: 63.99rem)', () => {
        gsap.utils.toArray<HTMLElement>('[data-leaf]', root.current).forEach((leaf) => {
          gsap.fromTo(leaf, { rotationY: 0 }, { rotationY: -112, ease: 'power1.inOut', scrollTrigger: { trigger: leaf.parentElement, start: 'top 80%', end: 'top 42%', scrub: 0.4 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-[linear-gradient(#3a0f2c,var(--color-plum)_30%)] text-white">
      <div ref={hold} className="motion-safe:lg:h-[380svh]">
        <div className="flex flex-col px-3 pt-14 pb-14 md:px-12 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh lg:pt-24 lg:pb-10">
          <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="px-2 md:px-0 lg:text-[min(4.4vw,8.5svh)]" />
          <p className="mt-3 max-w-[85ch] px-2 text-white/80 max-lg:text-base md:px-0 short:text-base">{text}</p>
          <ol className="mt-7 grid gap-3 lg:mt-8 motion-safe:lg:flex motion-reduce:lg:grid-cols-3 lg:min-h-0 lg:flex-1 lg:gap-3 short:mt-6">
            {items.map((item, index) => {
              const open = index === active;
              return (
                <li
                  key={item.title}
                  onClick={() => go(index)}
                  className={`relative overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_0%,#ff9dbf,var(--color-rose)_40%,#a3134d)] text-white [perspective:70rem] lg:min-w-0 lg:cursor-pointer lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:lg:grow ${open ? 'lg:grow-[7] motion-reduce:lg:grow' : 'lg:grow'} lg:basis-0`}
                >
                  <article className={`relative flex min-h-60 flex-col justify-end p-5 transition-opacity duration-500 lg:absolute lg:inset-0 lg:min-h-0 lg:w-[max(26rem,46vw)] lg:p-9 motion-reduce:lg:static motion-reduce:lg:w-auto ${open ? 'lg:delay-200' : 'motion-safe:lg:opacity-0'}`}>
                    <p aria-hidden className="font-display text-[4.5rem] leading-none lg:text-[min(11vw,22svh)] motion-reduce:lg:text-[7vw]">
                      {item.value}
                    </p>
                    <p aria-hidden className="text-lead font-semibold">{item.label}</p>
                    <h3 className="mt-3 font-display text-[1.75rem] leading-tight uppercase lg:mt-5 lg:text-[min(2.6vw,3rem)]">{item.title}</h3>
                    <p className="mt-1 max-w-[60ch] text-base leading-normal lg:mt-2 lg:text-body short:text-base">{item.text}</p>
                  </article>
                  <span data-leaf className={`absolute inset-0 origin-left rounded-[inherit] transition-transform duration-700 ease-[cubic-bezier(0.5,0,0.2,1)] [transform-style:preserve-3d] max-lg:transition-none motion-reduce:hidden ${open ? 'lg:pointer-events-none lg:[transform:rotateY(-112deg)]' : ''}`}>
                    <Leaf name={item.title} upright />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
