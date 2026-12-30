'use client';

import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

/** A look through a microscope. With every reason the next picture opens in the round view and the ring around it turns a little. */
export function Scope({ title, text, items, action }: Of<'scope'>) {
  const root = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(root, items.length);

  return (
    <section className="bg-ink text-white">
      <div className="px-5 pt-16 md:px-12 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-[4vw] lg:pt-24">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.3rem,10vw,4rem)] lg:text-[clamp(2.75rem,4.6vw,6rem)]" />
        <p className="mt-4 text-lead text-white/82">{text}</p>
      </div>
      <div ref={root} className="motion-safe:h-(--track)" style={{ '--track': `${100 + items.length * 60}svh` } as React.CSSProperties}>
        <div className="flex flex-col justify-center gap-6 overflow-hidden px-5 py-12 max-md:[@media(max-height:46rem)]:gap-3 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-0 motion-safe:pt-16 md:px-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-[5vw]">
          <div aria-hidden className="relative mx-auto aspect-square w-[min(78vw,44svh)] max-md:[@media(max-height:46rem)]:w-[33svh] motion-reduce:hidden lg:order-last lg:w-[min(42vw,80svh)]">
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full text-white/45 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: `rotate(${active * -30}deg)` }}>
              <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="0.5 2.066" />
              <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="6.5" strokeDasharray="0.7 24.433" />
            </svg>
            <div className="absolute inset-[5.5%] overflow-hidden rounded-full bg-black">
              {items.map((item, index) => (
                <img
                  key={item.title}
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover motion-safe:data-now:[animation:scope-focus_1.5s_ease-out] transition-[clip-path,scale] duration-[1100ms] ease-[cubic-bezier(0.3,0.8,0.2,1)]"
                  data-now={index === active || undefined}
                  style={{ clipPath: `circle(${index <= active ? 72 : 0}% at 50% 50%)`, scale: index === active ? 1 : 1.18 }}
                />
              ))}
              <span className="absolute inset-0 rounded-full shadow-[inset_0_0_3rem_1rem_rgb(0_0_0/0.75)]" />
            </div>
            <span className="absolute inset-x-0 top-1/2 mx-auto h-px w-[7%] bg-lime" />
            <span className="absolute inset-y-0 left-1/2 my-auto h-[7%] w-px bg-lime" />
          </div>
          <ol>
            {items.map((item, index) => (
              <li key={item.title} className="border-t border-white/15 first:border-0">
                <h3>
                  <button type="button" onClick={() => go(index)} aria-current={index === active || undefined} className={`w-full py-2.5 max-md:[@media(max-height:46rem)]:py-1.5 text-left font-display text-[clamp(1.5rem,6.4vw,2.5rem)] leading-tight uppercase transition-colors duration-500 motion-reduce:text-white lg:py-3 lg:text-[min(3.1vw,6.6svh)] ${index === active ? 'text-lime' : 'text-white/55 hover:text-white'}`}>
                    {item.title}
                  </button>
                </h3>
                <div className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:grid-rows-[1fr] motion-reduce:opacity-100 ${index === active ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}>
                  <p className="overflow-hidden leading-normal text-white/88 max-md:[@media(max-height:46rem)]:text-[0.9rem] max-md:[@media(max-height:46rem)]:leading-snug lg:text-lead">
                    {item.text}
                    <span className="block h-4" />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {action && (
        <div className="px-5 pb-16 md:px-12 lg:pb-20">
          <Button href={action.href} tone="lime">
            {action.label}
          </Button>
        </div>
      )}
    </section>
  );
}
