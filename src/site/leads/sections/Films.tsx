'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

/** X-ray films on a light box. The scroll pushes one after the other in front of the lamp, which flickers and goes on (.film-lamp in styles.css). */
export function Films({ title, text, items }: Of<'films'>) {
  const root = useRef<HTMLElement>(null);
  const { active, go } = useSteps(root, items.length);

  return (
    <section ref={root} className="bg-[#151923] text-white motion-safe:h-(--track)" style={{ '--track': `${100 + items.length * 65}svh` } as React.CSSProperties}>
      <div className="flex flex-col gap-6 overflow-hidden py-20 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 motion-safe:pb-20 lg:block lg:motion-safe:p-0">
        <div className="relative z-10 px-5 md:px-12 lg:flex lg:h-full lg:w-[44vw] lg:flex-col lg:justify-center lg:pt-14 lg:pr-0">
          <RevealHeadline size="heading" lines={[title]} className="text-balance max-lg:text-[clamp(2rem,8.8vw,3.75rem)] lg:text-[min(4.4vw,9.6svh)]" />
          <p className="mt-3 text-white/80 max-lg:text-[0.9375rem] max-lg:leading-snug lg:mt-4 lg:max-w-[36vw] lg:text-body">{text}</p>
          <ol className="mt-8 hidden gap-2 motion-safe:lg:flex">
            {items.map((item, index) => (
              <li key={item.title} className="flex-1">
                <button type="button" onClick={() => go(index)} aria-label={item.title} className="block w-full max-w-24 py-2">
                  <span className={`block h-1 rounded-full transition-colors duration-500 ${index <= active ? 'bg-lime' : 'bg-white/20'}`} />
                </button>
              </li>
            ))}
          </ol>
          <Texts items={items} active={active} className="mt-5 max-lg:hidden lg:max-w-[36vw]" />
        </div>
        <div aria-hidden className="relative min-h-0 flex-1 [perspective:70rem] motion-reduce:hidden lg:absolute lg:inset-y-0 lg:right-0 lg:left-[40vw]">
          {/* The light box behind the films */}
          <div className="absolute inset-x-0 top-1/2 h-[min(104%,150vw)] -translate-y-1/2 bg-[linear-gradient(90deg,transparent,rgb(150_190_255/0.14)_30%,rgb(170_205_255/0.2)_50%,rgb(150_190_255/0.14)_70%,transparent)] lg:h-[86%]" />
          {items.map((item, index) => {
            const place = index - active;
            return (
              <div
                key={item.title}
                data-on={place === 0 || undefined}
                data-past={place < 0 || undefined}
                className="film-lamp absolute top-1/2 left-1/2 aspect-[2/3] h-full max-h-[118vw] overflow-hidden rounded-[0.4rem] bg-black shadow-[0_0_0_1px_rgb(190_215_255/0.35),0_1.5rem_4rem_rgb(0_0_0/0.6)] transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-[78%] lg:data-past:opacity-0"
                style={{ transform: `translate(-50%,-50%) translateX(${Math.sign(place) * (Math.abs(place) ? 104 + (Math.abs(place) - 1) * 84 : 0)}%) rotateY(${place ? Math.sign(place) * -38 : 0}deg) scale(${place ? 0.82 : 1})` }}
              >
                <img src={item.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                <span className="absolute top-[4%] left-[7%] font-display text-[clamp(1.5rem,4svh,3rem)] text-white/90">{index + 1}</span>
              </div>
            );
          })}
        </div>
        <Texts items={items} active={active} className="px-5 md:px-12 lg:hidden" />
      </div>
    </section>
  );
}

/** The text of the film in front of the lamp. With reduced motion: all of them, one below the other. */
function Texts({ items, active, className }: { items: Of<'films'>['items']; active: number; className: string }) {
  return (
    <div className={`grid ${className}`}>
      {items.map((item, index) => (
        <div key={item.title} aria-hidden={index !== active} className={`transition-[opacity,translate,visibility] duration-500 motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:mb-6 ${index === active ? 'delay-200' : `motion-safe:invisible motion-safe:opacity-0 ${index < active ? 'motion-safe:-translate-y-6' : 'motion-safe:translate-y-6'}`}`}>
          <h3 className="font-display text-[clamp(1.75rem,7.4vw,2.6rem)] leading-tight text-lime uppercase lg:text-[min(2.9vw,6.4svh)]">{item.title}</h3>
          <p className="mt-2 leading-normal text-white/90 lg:text-lead">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
