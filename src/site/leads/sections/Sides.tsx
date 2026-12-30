'use client';

import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

/** Two photos side by side (on phones below each other). The one that is told about grows from thin to fat and shows its text. */
export function Sides({ title, items, end, action }: Of<'sides'>) {
  const root = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(root, items.length);

  return (
    <section className="bg-ink text-white">
      <div ref={root} className="motion-safe:h-[250svh]">
        <div className="flex flex-col px-3 pt-20 pb-12 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:pt-22 lg:pb-8">
          <RevealHeadline size="heading" lines={[title]} className="shrink-0 px-2 text-balance max-lg:text-[clamp(2rem,8.8vw,3.75rem)] md:px-0 lg:text-[min(4.6vw,10svh)]" />
          <div className="mt-5 flex min-h-0 flex-1 flex-col gap-3 lg:mt-7 lg:flex-row lg:gap-4">
            {items.map((item, index) => {
              const open = index === active;
              return (
                <article key={item.title} style={{ flexGrow: open ? 5 : 1 }} className="relative isolate min-h-16 basis-0 overflow-hidden rounded-3xl bg-[#0b0f18] transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:min-h-[34rem] motion-reduce:flex-1! lg:min-w-28">
                  {/* Upright photos: above the text on phones, right of it on big screens. A closed panel shows the middle of them. */}
                  <div aria-hidden className="absolute top-0 right-0 -z-10 h-[64%] min-h-16 w-full lg:h-full lg:max-w-[44vw]">
                    <img src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-[60%_42%] brightness-55 saturate-50" />
                    {/* A scanner light goes over the photo and brings its colors. */}
                    <img src={item.image} alt="" loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover object-[60%_42%] brightness-115 transition-[clip-path] ease-[cubic-bezier(0.45,0,0.3,1)] motion-reduce:[clip-path:none]! ${open ? 'delay-300 duration-[1500ms]' : 'duration-500'}`} style={{ clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)' }} />
                    <span className={`absolute inset-x-0 top-0 h-full transition-[translate,opacity] ease-[cubic-bezier(0.45,0,0.3,1)] motion-reduce:hidden ${open ? 'translate-y-full opacity-0 delay-[300ms,1500ms] duration-[1500ms,400ms]' : 'opacity-100 duration-0'}`}>
                      <span className="absolute inset-x-0 top-0 h-px bg-lime shadow-[0_0_1.2rem_0.3rem_rgb(184_251_60/0.55)]" />
                      <span className="absolute inset-x-0 bottom-full h-24 bg-linear-to-t from-lime/30 to-transparent" />
                    </span>
                  </div>
                  <div aria-hidden className={`absolute inset-0 -z-10 bg-[linear-gradient(transparent_26%,#0b0f18_62%)] transition-opacity duration-700 motion-reduce:opacity-100 lg:right-0 lg:left-auto lg:w-[45vw] lg:bg-[linear-gradient(90deg,#0b0f18_3%,rgb(11_15_24/0.72)_28%,transparent_58%)] ${open ? '' : 'opacity-0'}`} />
                  {/* The text keeps its width while the photo grows, so its lines never jump. */}
                  <div className={`absolute inset-x-0 bottom-0 p-5 transition-[opacity,translate] duration-500 motion-reduce:translate-y-0 motion-reduce:opacity-100 lg:w-[47vw] lg:p-9 ${open ? 'delay-300' : 'pointer-events-none translate-y-6 opacity-0'}`}>
                    <h3 className="font-display text-[clamp(1.75rem,7.4vw,2.6rem)] leading-tight uppercase lg:text-[min(3.6vw,7.4svh)]">{item.title}</h3>
                    <p className="mt-2 leading-snug text-white/92 max-lg:text-[0.98rem] max-md:[@media(max-height:46rem)]:text-[0.875rem] lg:mt-3 lg:text-[min(1.35vw,2.75svh)]">
                      <Rich text={item.text} />
                    </p>
                  </div>
                  <button type="button" onClick={() => go(index)} tabIndex={open ? -1 : 0} className={`absolute inset-0 flex items-center px-5 text-left font-display text-2xl uppercase transition-opacity duration-300 motion-reduce:hidden lg:items-end lg:justify-center lg:px-0 lg:pb-8 ${open ? 'pointer-events-none opacity-0' : 'delay-300'}`}>
                    <span className="whitespace-nowrap lg:rotate-180 lg:text-4xl lg:[writing-mode:vertical-rl]">
                      {item.title}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      {(end || action) && (
        <div className="px-5 pt-9 pb-16 md:px-12 lg:flex lg:items-center lg:justify-between lg:gap-16 lg:pt-10 lg:pb-24">
          {end && (
            <p className="max-w-[78ch] text-lead text-white/88">
              <Rich text={end} />
            </p>
          )}
          {action && (
            <Button href={action.href} tone="lime" className="mt-7 shrink-0 lg:mt-0">
              {action.label}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
