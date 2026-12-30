'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

/** A big phone. Every service is an open app; the scroll swipes to the next one. Beside it all their names. */
export function Phone({ title, text, items }: Of<'phone'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);

  return (
    <section className="bg-[radial-gradient(60%_50%_at_72%_50%,#6d1645,var(--color-plum)_70%)] text-white">
      {/* On computers this column stands beside the held phone. */}
      <div className="px-5 pt-16 md:px-12 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:z-10 lg:motion-safe:-mb-[100svh] lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:w-[52vw] lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:pt-24 lg:motion-safe:pr-0 lg:motion-safe:pb-7">
        <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="text-balance max-lg:text-[clamp(2.5rem,11.4vw,4.5rem)] lg:text-[min(4.6vw,8.6svh)] short:text-[min(4vw,7.4svh)]" />
        <p className="mt-3 text-white/80 max-lg:text-lead short:text-base">{text}</p>
        <ul className="mt-7 max-lg:hidden motion-reduce:hidden short:mt-4">
          {items.map(({ title: name }, index) => (
            <li key={name}>
              <button type="button" aria-current={index === active} onClick={() => go(index)} className={`cursor-pointer text-left font-display text-[min(2.3vw,4.7svh)] leading-[1.3] short:text-[min(2.2vw,4svh)] uppercase transition-[color,translate] duration-500 focus-visible:outline-2 focus-visible:outline-lime ${index === active ? 'translate-x-5 text-lime' : 'text-white/60 hover:text-white'}`}>
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div ref={hold} className="motion-safe:h-(--track)" style={{ '--track': `${items.length * 48 + 80}svh` } as React.CSSProperties}>
        <div className="flex flex-col items-center overflow-hidden px-5 pt-22 pb-6 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:pt-24 lg:pb-7 lg:motion-safe:pl-[59vw]">
          <div className="min-h-0 w-full flex-1 [perspective:80rem] motion-safe:h-full lg:w-auto">
            <div
              className="relative mx-auto h-full rounded-[3.2rem] bg-[linear-gradient(120deg,#5b4a5e,#17101a_30%,#0a060c_70%,#6b5a6e)] p-2.5 shadow-[0_3rem_6rem_rgb(0_0_0/0.6)] transition-transform duration-900 ease-out motion-safe:w-[min(100%,25rem)] lg:motion-safe:w-[min(30vw,46svh)] lg:motion-safe:min-w-[21.5rem] motion-reduce:transform-none! motion-reduce:rounded-3xl"
              style={{ transform: `rotateY(${active % 2 ? -9 : 9}deg) rotateX(${active % 2 ? 3 : -2}deg)` }}
            >
              <div className="relative h-full overflow-hidden rounded-[2.65rem] bg-[#151923] motion-reduce:rounded-2xl">
                <span aria-hidden className="absolute top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black motion-reduce:hidden" />
                <div className="h-full transition-transform duration-900 ease-[cubic-bezier(0.65,0,0.2,1)] motion-safe:flex motion-reduce:transform-none!" style={{ transform: `translateX(${-active * 100}%)` }}>
                  {items.map((item, index) => (
                    <article key={item.title} className="relative flex h-full w-full shrink-0 flex-col overflow-hidden motion-reduce:mb-6 motion-reduce:h-auto">
                      <div className="relative min-h-0 flex-1 motion-reduce:h-48 motion-reduce:flex-none">
                        <img src={item.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_45%,#151923)]" />
                      </div>
                      <div className={`relative px-6 pb-9 transition-[translate] delay-200 duration-900 ease-out ${index === active ? '' : 'motion-safe:translate-y-16'}`}>
                        <h3 className="font-display text-[1.75rem] leading-[1.08] text-balance uppercase">{item.title}</h3>
                        <p className="mt-2.5 text-base leading-normal text-white/90 max-md:[@media(max-height:46rem)]:text-[0.9375rem] short:text-[0.9375rem]">
                          <Rich text={item.text} />
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
                <span aria-hidden className="absolute bottom-2.5 left-1/2 h-1.25 w-28 -translate-x-1/2 rounded-full bg-white/80 motion-reduce:hidden" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
