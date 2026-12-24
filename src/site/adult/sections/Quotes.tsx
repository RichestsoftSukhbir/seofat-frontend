'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { stateOf } from '@/site/ui/StepText';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

function Quote({ item, state }: { item: Of<'quotes'>['items'][number]; state: SwapState }) {
  const root = useRef<HTMLElement>(null);
  useSwap(root, state);
  return (
    <figure ref={root} data-swap="wait" className="motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:visible! motion-reduce:py-6">
      <blockquote className="font-display text-[clamp(1.9rem,8.8vw,3.2rem)] leading-[1.14] text-balance lg:text-[min(4.5vw,9svh)]">
        <SwapText by="line" text={item.quote} start={0.2} />
      </blockquote>
      <figcaption className="mt-6 text-lead lg:mt-8">
        <strong className="block">
          <SwapText by="line" text={item.name} start={0.6} />
        </strong>
        <SwapText by="line" text={item.role} start={0.7} />
      </figcaption>
    </figure>
  );
}

/** What clients say, one voice at a time. The lips of the photo speak from the dark. */
export function Quotes({ title, items, image }: Of<'quotes'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);
  return (
    <section className="bg-[#0e0711] text-white">
      <div ref={hold} className="motion-safe:h-(--track)" style={{ '--track': `${items.length * 70 + 60}svh` } as React.CSSProperties}>
        <div className="relative isolate flex flex-col overflow-hidden px-5 pt-22 pb-9 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:pt-28 lg:pb-14">
          <div aria-hidden className="absolute inset-0 -z-10">
            <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(rgb(14_7_17/0.75),rgb(14_7_17/0.25)_30%,#0e0711_78%)] lg:bg-[linear-gradient(90deg,#0e0711_18%,rgb(14_7_17/0.75)_55%,rgb(14_7_17/0.15))]" />
          </div>
          <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="text-balance max-lg:text-[clamp(2.1rem,9.4vw,4rem)] lg:max-w-[70%] lg:text-[min(3.6vw,7svh)]" />
          <div className="mt-auto grid items-end lg:max-w-[72%]">
            {items.map((item, index) => (
              <Quote key={item.name} item={item} state={stateOf(index, active)} />
            ))}
          </div>
          <div className="mt-7 flex gap-2 motion-reduce:hidden">
            {items.map(({ name }, index) => (
              <button key={name} type="button" aria-label={name} aria-current={index === active} onClick={() => go(index)} className="group flex h-8 cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-white">
                <i className={`block h-1 rounded-full transition-[width,background-color] duration-500 ${index === active ? 'w-16 bg-lime' : 'w-8 bg-white/50 group-hover:bg-white'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
