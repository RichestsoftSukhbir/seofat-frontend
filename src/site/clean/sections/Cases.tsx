'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { useSteps } from '@/site/ui/useSteps';
import type { CleanOf } from '../types';

const slide = 'transition-[translate,opacity,visibility] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]';

/** Case studies. The scroll moves from project to project: the name lights up, its photo comes up, and the number rolls. */
export function Cases({ title, text, items }: CleanOf<'cases'>) {
  const root = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(root, items.length);

  return (
    <section className="bg-ink text-white">
      <div className="px-5 pt-16 text-center md:px-12 lg:pt-20">
        <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,10.6vw,4rem)] lg:text-[clamp(3rem,5.2vw,6.5rem)]" />
        <p className="mx-auto mt-4 max-w-[72ch] text-white/75 lg:text-body">{text}</p>
      </div>
      <div ref={root} className="motion-safe:h-(--track)" style={{ '--track': `${100 + items.length * 62}svh` } as React.CSSProperties}>
        <div className="flex flex-col gap-5 overflow-hidden px-5 py-14 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 motion-safe:pb-16 md:px-12 lg:grid lg:grid-cols-[1fr_minmax(0,38vw)_1fr] lg:items-center lg:gap-[4vw] lg:motion-safe:pt-16 lg:motion-safe:pb-8">
          <ol className="flex gap-x-5 gap-y-1 max-lg:flex-wrap lg:grid lg:gap-0 motion-reduce:hidden">
            {items.map((item, index) => (
              <li key={item.title}>
                <button type="button" onClick={() => go(index)} aria-current={index === active || undefined} className={`flex items-center gap-3 py-1 text-left font-semibold transition-colors duration-500 lg:py-[1.7svh] lg:text-[min(1.8vw,3.6svh)] ${index === active ? 'text-white' : 'text-white/55 hover:text-white'}`}>
                  <span aria-hidden className={`size-2.5 rounded-full bg-lime transition-[scale,margin] duration-500 max-lg:hidden ${index === active ? '' : '-mr-[1.375rem] scale-0'}`} />
                  {item.title}
                </button>
              </li>
            ))}
          </ol>
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl motion-reduce:hidden lg:h-[min(74svh,46vw)] lg:flex-none">
            {items.map((item, index) => (
              <img key={item.title} src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: `translateY(${Math.max(-1, Math.min(1, index - active)) * (index > active ? 103 : 30)}%)`, zIndex: index }} />
            ))}
          </div>
          <div className="grid">
            {items.map((item, index) => {
              const on = index === active;
              return (
                <article key={item.title} aria-hidden={!on} className={`${slide} motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:mb-10 ${on ? 'delay-150' : `motion-safe:invisible motion-safe:opacity-0 ${index < active ? 'motion-safe:-translate-y-10' : 'motion-safe:translate-y-10'}`}`}>
                  {item.logo && <img src={item.logo} alt={item.title} loading="lazy" decoding="async" className="mb-4 h-12 w-auto rounded-lg max-lg:hidden" />}
                  <h3 className="sr-only">{item.title}</h3>
                  <p className="font-display text-[clamp(3.4rem,16vw,5rem)] leading-[1.1] text-lime lg:text-[min(6.6vw,14svh)]">
                    <RollingNumber value={item.value} on={on} />
                  </p>
                  <p className="text-lead font-semibold">{item.label}</p>
                  <p className="mt-3 leading-normal text-white/80 max-md:[@media(max-height:46rem)]:text-[0.9rem] lg:text-body">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
