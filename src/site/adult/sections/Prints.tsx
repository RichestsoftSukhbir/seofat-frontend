'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { StepText, stateOf } from '@/site/ui/StepText';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

const tilts = [-5, 4, -2, 6, -4, 3];
const places = [[-3, 2], [4, -2], [-1, -3], [3, 3], [-4, 0], [1, 1]];

/** Printed photos that are thrown on a pile, one for every point. */
export function Prints({ title, text, items }: Of<'prints'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);
  const intro = (
    <>
      <RevealHeadline size="heading" accent="text-[#d81b60]" lines={[title]} className="text-balance max-lg:text-[clamp(2.4rem,10.4vw,4.5rem)] lg:text-[min(3.9vw,7.4svh)] short:text-[min(3.5vw,6.6svh)]" />
      {text && <p className="mt-3 text-lead lg:text-body short:text-base"><Rich text={text} /></p>}
    </>
  );

  return (
    <section className="bg-[linear-gradient(160deg,#fff3f6,var(--color-blush)_45%,#ffd0dd)] text-ink">
      <div className="px-5 pt-16 md:px-12 lg:hidden">{intro}</div>
      <div ref={hold} className="motion-safe:h-(--track)" style={{ '--track': `${items.length * 62 + 70}svh` } as React.CSSProperties}>
        <div className="flex flex-col overflow-hidden px-5 pt-24 pb-8 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:flex-row lg:items-center lg:gap-[6vw] lg:pt-22 lg:pb-6">
          <div className="relative h-[42svh] shrink-0 motion-reduce:hidden max-md:[@media(max-height:46rem)]:h-[34svh] lg:h-full lg:w-[46%]">
            {items.map(({ image, title: name }, index) => (
              <button
                key={name}
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => go((index + 1) % items.length)}
                className="absolute top-1/2 left-1/2 aspect-[1/1.1] h-[92%] max-w-full cursor-pointer bg-white p-[3%] pb-[13%] shadow-[0_1.5rem_3rem_rgb(90_10_50/0.35)] transition-[transform,visibility] duration-800 ease-[cubic-bezier(0.2,0.9,0.25,1)] lg:h-auto lg:w-[min(84%,66svh)]"
                style={{
                  transform: index <= active ? `translate(calc(-50% + ${places[index % 6][0]}%), calc(-50% + ${places[index % 6][1]}%)) rotate(${tilts[index % 6]}deg)` : `translate(${index % 2 ? 60 : -190}%, 40%) rotate(${index % 2 ? 50 : -50}deg)`,
                  visibility: index <= active ? 'visible' : 'hidden',
                }}
              >
                <img src={image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              </button>
            ))}
          </div>
          <div className="lg:flex-1">
            <div className="border-b-2 border-ink/12 pb-6 max-lg:hidden short:pb-4">{intro}</div>
            <div className="mt-6 grid lg:mt-7 short:mt-5">
              {items.map((item, index) => (
                <StepText key={item.title} item={item} state={stateOf(index, active)} titleClass="font-display text-[clamp(1.9rem,8.6vw,3rem)] leading-[1.08] text-balance text-[#d81b60] uppercase lg:text-[min(3.6vw,7svh)] short:text-[min(3.2vw,6.2svh)]" className="lg:text-subhead short:text-body short:leading-normal max-md:[@media(max-height:46rem)]:text-base" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
