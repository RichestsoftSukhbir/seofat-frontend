'use client';

import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSteps } from '@/site/ui/useSteps';
import type { CleanOf } from '../types';

/** Big names one below the other. The scroll goes through them, and the photo behind them changes with the name. */
export function Names({ title, text, items, end, action }: CleanOf<'names'>) {
  const root = useRef<HTMLElement>(null);
  const { active, go } = useSteps(root, items.length);

  return (
    <section ref={root} className="bg-ink text-white motion-safe:h-(--track)" style={{ '--track': `${100 + items.length * 45}svh` } as React.CSSProperties}>
      <div className="relative isolate flex flex-col overflow-hidden px-5 pt-20 pb-14 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:justify-center lg:pt-[max(5.25rem,11svh)] lg:pb-6">
        {/* On phones the photo stands below the text; a long text needs more room. */}
        <div aria-hidden className={`absolute inset-x-0 -z-10 ${text.length > 130 ? 'top-[37%] h-[31%] max-lg:[@media(max-height:46rem)]:top-[45%] max-lg:[@media(max-height:46rem)]:h-[22%]' : 'top-[21%] h-[42%] max-lg:[@media(max-height:46rem)]:top-[34%] max-lg:[@media(max-height:46rem)]:h-[30%]'} max-lg:[mask-image:linear-gradient(transparent,#000_22%)] lg:inset-y-0 lg:right-0 lg:left-[30%] lg:h-full`}>
          {items.map((item, index) => (
            <img key={item.name} src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-[clip-path] duration-[1100ms] ease-[cubic-bezier(0.65,0,0.2,1)]" style={{ clipPath: index <= active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)' }} />
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(rgb(21_25_35/0.3),rgb(21_25_35/0.1)_40%,var(--color-ink)_96%)] lg:bg-[linear-gradient(90deg,var(--color-ink),rgb(21_25_35/0.35)_45%,transparent_75%)]" />
        </div>
        <RevealHeadline size="heading" lines={[title]} className="text-balance max-lg:text-[clamp(2.1rem,9.2vw,4rem)] lg:text-[min(3.3vw,6.6svh)]" />
        <p className="mt-2 text-white/90 lg:max-w-[44vw] lg:text-lead">{text}</p>
        <ol className="max-lg:mt-auto lg:mt-[3svh]">
          {items.map((item, index) => (
            <li key={item.name}>
              <button type="button" onClick={() => go(index)} aria-current={index === active || undefined} className={`block origin-left py-[0.25svh] text-left font-display text-[clamp(1.2rem,5.6vw,2.6rem)] leading-[1.14] uppercase transition-[color,translate] duration-500 motion-reduce:text-white lg:text-[min(3.7vw,6.3svh)] ${index === active ? 'text-lime lg:translate-x-[1.5vw]' : 'text-white/55 hover:text-white'}`}>
                {item.name}
              </button>
              {item.text && (
                <p className={`grid overflow-hidden text-white/90 transition-[max-height,opacity] duration-500 lg:max-w-[42vw] lg:text-[min(1.3vw,2.6svh)] lg:leading-snug max-lg:text-[0.95rem] max-lg:leading-snug ${index === active ? 'max-h-44 opacity-100' : 'motion-safe:max-h-0 motion-safe:opacity-0'}`}>
                  <span className="pb-2 lg:pl-[1.5vw]">{item.text}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
        {end && <p className="mt-4 max-w-[70ch] text-white/85 lg:max-w-[46vw]">{end}</p>}
        {action && (
          <Button href={action.href} className="mt-5 self-start lg:mt-[3svh]">
            {action.label}
          </Button>
        )}
      </div>
    </section>
  );
}
