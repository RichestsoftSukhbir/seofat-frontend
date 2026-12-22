'use client';

import { useRef, useState } from 'react';
import { FatHeading } from '../../FatHeading';
import { useProgress } from '../../useProgress';
import { cn } from '@/lib/utils';
import type { Section } from '../types';
import { wrap } from '../wrap';

/** The steps spell a word. The current step's letter goes fat while the rest stay thin. */
export function Word({ title, text, steps }: Extract<Section, { type: 'word' }>) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useProgress(track, (p) => setActive(Math.min(steps.length - 1, Math.floor(p * steps.length))), {
    media: '(min-width: 1024px) and (min-height: 700px)',
  });

  const goTo = (i: number) => {
    const { top, height } = track.current!.getBoundingClientRect();
    scrollTo({ top: scrollY + top + ((height - innerHeight) * (i + 0.5)) / steps.length });
  };

  return (
    <section className="bg-lime text-ink">
      <div className={`${wrap} pt-24 md:pt-36`}>
        <FatHeading lines={title} max="8rem" />
        <p className="mt-6 max-w-[52ch] text-lg md:text-xl">{text}</p>
      </div>
      <div ref={track} style={{ '--steps': steps.length } as React.CSSProperties} className="held:h-[calc(var(--steps)*70svh)]">
        <div className="held:sticky held:top-0 held:flex held:h-svh held:items-end held:pb-12">
          <div className={`${wrap} w-full py-14 held:py-0`}>
            <div className="hidden gap-[0.03em] text-[min(63svh,43vw)] leading-[0.74] held:flex" aria-hidden>
              {steps.map(({ letter }, i) => (
                <button key={i} type="button" tabIndex={-1} onClick={() => goTo(i)} data-on={i === active} className="swell uppercase">
                  {letter}
                </button>
              ))}
            </div>
            <ol className="held:relative held:mt-8 held:h-52">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className={cn(
                    'grid gap-x-12 gap-y-4 border-t-2 border-ink py-8 transition-[opacity,visibility,translate] duration-500 ease-out-expo held:absolute held:inset-0 held:grid-cols-[1.1fr_1fr_1fr] held:py-6',
                    i === active ? '' : 'held:invisible held:translate-y-4 held:opacity-0',
                  )}
                >
                  <h3 className="flex items-end gap-4 text-3xl leading-none font-bold held:block held:text-4xl">
                    <span className="swell text-[6rem] leading-[0.74] uppercase held:hidden" data-on="true" aria-hidden>
                      {step.letter}
                    </span>
                    {step.title}
                  </h3>
                  <p className="text-lg">
                    <strong className="block">{step.lead}</strong>
                    {step.text}
                  </p>
                  <ul className="space-y-1.5">
                    {step.points.map((point) => (
                      <li key={point} className="border-b border-ink/25 pb-1.5 last:border-0">
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
