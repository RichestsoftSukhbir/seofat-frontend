'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { StepText, stateOf } from '@/site/ui/StepText';
import { useSteps } from '@/site/ui/useSteps';
import { Lipstick } from '../parts/Lipstick';
import type { Of } from '../types';

const tones = ['#ff8fb4', '#ff6fa0', '#ff4f93', '#f0307a', '#d81b60', '#b80f4b', '#8f0a3a', '#6d0830'];

/** Every point turns up one more lipstick, each higher than the one before: the row grows into a chart. */
export function Lipsticks({ title, texts, items }: Of<'lipsticks'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);

  const intro = (
    <>
      <RevealHeadline size="heading" accent="text-[#d81b60]" lines={[title]} className="text-balance max-lg:text-[clamp(2.75rem,12vw,5rem)] lg:text-[min(3.7vw,7.2svh)]" />
      {texts.map((text) => (
        <p key={text} className="mt-3 text-lead lg:mt-4 lg:text-body short:mt-3 short:text-base">
          {text}
        </p>
      ))}
    </>
  );

  return (
    <section className="bg-blush text-ink">
      <div className="px-5 pt-16 lg:hidden">{intro}</div>
      <div ref={hold} className="motion-safe:h-[290svh] motion-safe:lg:h-[360svh]">
        <div className="flex flex-col px-5 pt-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-24 md:px-12 lg:flex-row lg:gap-[4vw] lg:pt-24">
          <div className="shrink-0 lg:flex lg:w-[43%] lg:flex-col lg:justify-center lg:pb-12">
            {/* On phones the headline stands above the held screen. Only one of the two is ever shown. */}
            <div className="border-b-2 border-ink/12 pb-6 max-lg:hidden short:pb-4">{intro}</div>
            <div className="grid lg:pt-6 short:pt-4">
            {items.map((item, index) => (
              <StepText
                key={item.title}
                item={item}
                state={stateOf(index, active)}
                titleClass="font-display text-[clamp(2.25rem,10vw,3.25rem)] leading-[1.05] text-[#d81b60] uppercase lg:text-[min(4.2vw,7.8svh)]"
                className="lg:text-subhead short:text-lead"
              />
            ))}
            </div>
          </div>
          <div className="mt-8 flex min-h-0 flex-1 items-end gap-1.5 motion-reduce:hidden sm:gap-3 lg:mt-0 lg:gap-[0.9vw]">
            {items.map(({ title: name }, index) => (
              <button
                key={name}
                type="button"
                aria-label={name}
                aria-current={index === active}
                onClick={() => go(index)}
                className="h-full flex-1 cursor-pointer transition-transform duration-500 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Lipstick up={index <= active ? 0.3 + (0.7 * (index + 1)) / items.length : 0.14} on={index <= active} tone={tones[index % tones.length]} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
