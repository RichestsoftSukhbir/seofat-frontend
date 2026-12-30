'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { useAutoSteps } from '@/site/ui/useAutoSteps';
import type { Of } from '../types';

/** Before the first signal, then one step for each of the five signals. */
const stay = [500, 600, 600, 600, 600, 3200];
/** From which score a lead is warm and hot, and the colors of the card. */
const grades = [
  { from: 0, card: 'bg-[#2a3142] text-white', bar: 'bg-white', soft: 'border-white/15' },
  { from: 40, card: 'bg-sky text-ink', bar: 'bg-ink', soft: 'border-ink/20' },
  { from: 80, card: 'bg-lime text-ink', bar: 'bg-ink', soft: 'border-ink/20' },
];

/** Lead scoring: one lead collects points while the section runs by itself. The card gets warmer and turns lime when it is time to call. */
export function Score({ title, text, items, card, signals, names }: Of<'score'>) {
  const root = useRef<HTMLDivElement>(null);
  const { active, still, hold } = useAutoSteps(root, stay);
  const count = still ? signals.length : active;
  const score = signals.slice(0, count).reduce((sum, [, points]) => sum + points, 0);
  const grade = grades.findLastIndex(({ from }) => score >= from);
  const { card: tone, bar, soft } = grades[grade];

  return (
    <section className="bg-ink px-3 py-16 text-white md:px-12 lg:py-28">
      <div className="lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-[5vw]">
        <div className="px-2 md:px-0">
          <RevealHeadline size="title" lines={[title]} className="text-balance max-md:text-[clamp(2.6rem,11vw,4rem)] lg:text-[clamp(3rem,5.2vw,6.5rem)]" />
          <p className="mt-5 max-w-[58ch] text-lead text-white/85">
            <Rich text={text} />
          </p>
          <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item.title} className="border-t border-white/20 py-4">
                <h3 className="text-lead font-bold">{item.title}</h3>
                <p className="mt-1 leading-normal text-white/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div ref={root} {...hold} className={`mt-8 rounded-3xl p-6 transition-colors duration-300 md:p-9 lg:mt-0 lg:p-[2.4vw] ${tone}`}>
          <div className="flex items-start justify-between gap-4">
            <p className="text-lead font-semibold">{card}</p>
            <p className="font-semibold opacity-75">Example</p>
          </div>
          <div className="mt-2 flex items-end justify-between gap-4">
            {/* Quicker digits than elsewhere; the 1 of 100 stands closer to the zeros. */}
            <p className="[&_.roll>span]:!delay-0 [&_.roll>span]:!duration-400 [&_.roll:first-child:nth-last-child(3)]:-mr-[0.17em] text-[clamp(5.5rem,26vw,8rem)] leading-[1.1] font-semibold lg:text-[min(9vw,18svh)]">
              <RollingNumber value={String(score).padStart(2, '0')} />
            </p>
            <p aria-live="off" className="pb-4 font-display text-[clamp(1.6rem,7vw,2.4rem)] uppercase lg:pb-7 lg:text-[min(2.9vw,5.6svh)]">
              {names[grade]}
            </p>
          </div>
          <div aria-hidden className="h-2 overflow-hidden rounded-full bg-black/15">
            <span className={`block h-full origin-left rounded-full transition-[scale,background-color] duration-500 ${bar}`} style={{ scale: `${Math.max(0.02, score / 100)} 1` }} />
          </div>
          <ol className="mt-5">
            {signals.map(([name, points], index) => (
              <li key={name} className={`flex items-baseline justify-between gap-4 border-t py-2.5 text-lead leading-snug transition-opacity duration-300 ${soft} ${index < count ? '' : 'opacity-70'}`}>
                <span>{name}</span>
                <strong className={`tabular-nums transition-[translate,opacity] duration-300 ${index < count ? '' : 'translate-x-3 opacity-0'}`}>+{points}</strong>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
