'use client';

import { gsap } from 'gsap';
import { type CSSProperties, useEffect, useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSteps } from '../parts/useProgress';
import type { Of } from '../types';

/** Places of the dots on a face of 3 by 3 fields, for one to six. */
const dots = [[4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
/** Where each number sits on the die, as turns around x and y. */
const sides = [[0, 0], [0, 90], [90, 0], [-90, 0], [0, -90], [0, 180]];

function Dots({ count, className }: { count: number; className: string }) {
  return (
    <span className="grid size-full grid-cols-3 grid-rows-3 place-items-center p-[13%]">
      {Array.from({ length: 9 }, (_, place) => (
        <i key={place} className={dots[count - 1].includes(place) ? `size-[72%] rounded-full ${className}` : ''} />
      ))}
    </span>
  );
}

/** A big red die rolls with the scroll and shows the number of the point that is lit. Needs up to 6 points. */
export function Die({ title, text, items }: Of<'die'>) {
  const root = useRef<HTMLElement>(null);
  const die = useRef<HTMLDivElement>(null);
  const hop = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const last = useRef(0);
  const list = useRef<HTMLOListElement>(null);
  /** Long texts open one at a time on computers, so the list stays on one screen. */
  const long = items.some((item) => item.text.length > 90);
  const { active, go } = useSteps(root, items.length, list);

  useEffect(() => {
    if (active === last.current) return;
    const way = active > last.current ? 1 : -1;
    last.current = active;
    const [x, y] = sides[active];
    // Whole turns on top of the side that has to end up in front.
    const roll = gsap
      .timeline()
      .to(die.current, { rotationX: -x + active * 360, rotationY: -y + active * 360, duration: 1.15, ease: 'power3.out' }, 0)
      .fromTo(hop.current, { x: 0, rotation: 0 }, { keyframes: { x: [0, way * 26, 0], rotation: [0, way * 9, 0] }, duration: 1.1, ease: 'power1.inOut' }, 0)
      .to(hop.current, { yPercent: -24, duration: 0.3, ease: 'power2.out' }, 0)
      .to(hop.current, { yPercent: 0, duration: 0.75, ease: 'bounce.out' }, 0.3)
      .to(shadow.current, { scale: 0.68, opacity: 0.35, duration: 0.3, ease: 'power2.out' }, 0)
      .to(shadow.current, { scale: 1, opacity: 1, duration: 0.75, ease: 'bounce.out' }, 0.3);
    return () => void roll.kill();
  }, [active]);

  return (
    <section ref={root} className="bg-cream text-ink motion-safe:lg:h-[300svh]">
      <div className="flex flex-col justify-center gap-8 overflow-clip px-3 py-16 motion-safe:lg:sticky motion-safe:lg:top-0 md:px-12 lg:min-h-svh lg:gap-[5svh] lg:pt-24 lg:pb-10 short:gap-[3.5svh] short:pt-21 short:pb-9">
        <div className="px-2 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-[5vw] lg:px-0">
          <RevealHeadline size="title" accent="text-suit" lines={[title]} className={`text-balance max-md:text-[clamp(2.4rem,11vw,4rem)] ${long ? 'lg:text-[min(4vw,8.4svh)]' : 'lg:text-[min(5vw,10svh)]'}`} />
          <p className="mt-4 max-w-[62ch] lg:mt-0 short:text-base">{text}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-[1fr_1.6fr] md:items-center lg:grid-cols-[1fr_1.25fr] lg:gap-[5vw]">
          <div aria-hidden className="relative grid h-64 place-items-center [--die:8.5rem] lg:h-[52svh] lg:[--die:min(31svh,20vw)]">
            <div ref={shadow} className="absolute top-[calc(50%+var(--die)*0.52)] h-[calc(var(--die)*0.34)] w-[calc(var(--die)*1.55)] rounded-[50%] bg-[radial-gradient(closest-side,rgb(60_10_16/0.5),transparent)]" />
            <div ref={hop} className="will-change-transform [perspective:75rem]">
              {/* Seen a little from above and from the side. */}
              <div className="size-(--die) [transform-style:preserve-3d] [transform:rotateX(-20deg)_rotateY(-27deg)]">
                <div ref={die} className="relative size-full [transform-style:preserve-3d]">
                  {sides.map(([x, y], index) => (
                    <div key={index} style={{ '--turn': `rotateX(${x}deg) rotateY(${y}deg)` } as CSSProperties} className="absolute inset-0 [transform-style:preserve-3d] [transform:var(--turn)]">
                      {/* The flat core closes the round corners. */}
                      <div className="absolute inset-[8%] bg-[#8d0a1e] [transform:translateZ(calc(var(--die)*0.47))]" />
                      <div className="absolute inset-0 rounded-[17%] bg-[radial-gradient(circle_at_32%_26%,#ee3350,var(--color-suit)_52%,#9c0c20)] shadow-[inset_0_0_calc(var(--die)*0.07)_rgb(80_0_10/0.55)] [transform:translateZ(calc(var(--die)*0.5))]">
                        <Dots count={index + 1} className="bg-cream shadow-[inset_0_0.18rem_0.3rem_rgb(60_10_16/0.45)]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <ol ref={list} className="border-t-2 border-ink/15">
            {items.map((item, index) => {
              const on = index === active;
              return (
                <li key={item.title} className={`relative isolate flex items-center gap-4 border-b-2 border-ink/15 px-3 py-3 md:gap-6 md:px-5 ${long ? 'lg:py-[1svh] short:py-[0.45svh]' : 'lg:py-[1.75svh] short:py-[1.1svh]'}`}>
                  <span className={`absolute -inset-0.5 -z-10 origin-left rounded-2xl bg-ink transition-[scale,opacity] duration-500 ease-out motion-reduce:hidden ${on ? 'scale-x-100' : 'scale-x-0 opacity-0'}`} />
                  <span aria-hidden className={`size-10 shrink-0 rounded-[22%] transition-[background-color,rotate] duration-500 ease-out lg:size-[min(3.4rem,6svh)] ${on ? 'motion-safe:rotate-360 motion-safe:bg-lime bg-suit' : 'bg-suit'}`}>
                    <Dots count={index + 1} className={on ? 'bg-cream motion-safe:bg-ink' : 'bg-cream'} />
                  </span>
                  <div className={`transition-[color,translate] duration-500 ease-out ${on ? 'motion-safe:translate-x-2 motion-safe:text-white' : ''}`}>
                    <h3 className="font-display text-[1.45rem] leading-[1.15] uppercase lg:text-[clamp(1.5rem,min(2.3vw,4.4svh),2.9rem)]">
                      <button type="button" onClick={() => go(index)} className="cursor-pointer text-left uppercase after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-suit">
                        {item.title}
                      </button>
                    </h3>
                    <div className={long ? `grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:grid-rows-[1fr] ${on ? 'grid-rows-[1fr]' : 'lg:grid-rows-[0fr]'}` : ''}>
                      <p className="overflow-hidden pt-0.5 text-base leading-snug 2xl:text-lg">{item.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
