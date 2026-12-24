'use client';

import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { stateOf } from '@/site/ui/StepText';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

/** How deep the string hangs at `place` (0 to 1), in percent of its box. */
const hang = (place: number) => 12 + 66 * (1 - (2 * place - 1) ** 2);

function Step({ item, state }: { item: Of<'pearls'>['items'][number]; state: SwapState }) {
  const root = useRef<HTMLLIElement>(null);
  useSwap(root, state);
  const { title, text } = typeof item === 'string' ? { title: item, text: '' } : item;
  return (
    <li ref={root} data-swap="wait" className="motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:visible! motion-reduce:py-4">
      <h3 className={`mx-auto font-display leading-[1.08] text-balance uppercase ${text ? 'text-[clamp(2rem,9vw,3.2rem)] lg:text-[min(4.6vw,9svh)]' : 'max-w-[26ch] text-[clamp(1.8rem,8vw,3rem)] lg:text-[min(3.7vw,7.4svh)]'}`}>
        <SwapText by="letter" text={title} start={0.15} />
      </h3>
      {text && (
        <p className="mx-auto mt-3 max-w-[56ch] text-lead lg:text-subhead short:text-lead">
          <SwapText by="line" text={text} start={0.35} />
        </p>
      )}
    </li>
  );
}

/** The steps of a process are the pearls of a necklace. One pearl after the other slides onto the string. `satin`: black pearls on pink satin. */
export function Pearls({ satin, title, text, items, end, action }: Of<'pearls'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);

  return (
    <section className={`text-center ${satin ? 'bg-[linear-gradient(115deg,#ff6fa5,#ff4f93_22%,#ff86b3_38%,#ff5a9a_55%,#ff9cc1_72%,#ff5495)] text-ink' : 'bg-[radial-gradient(80%_60%_at_50%_30%,#4a1236,var(--color-plum)_60%,#0e0711)] text-white'}`}>
      <div ref={hold} className="motion-safe:h-(--track)" style={{ '--track': `${items.length * 55 + 80}svh` } as React.CSSProperties}>
        <div className="flex flex-col overflow-hidden px-5 pt-22 pb-8 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:pt-25 short:pt-22">
          <RevealHeadline size="heading" accent={satin ? 'text-white' : 'text-rose'} lines={[title]} className="text-balance max-lg:text-[clamp(2.3rem,10.4vw,4.5rem)] lg:text-[min(4.6vw,8.8svh)]" />
          {text && <p className={`mx-auto mt-3 max-w-[80ch] lg:text-lead short:text-base max-md:[@media(max-height:46rem)]:text-base ${satin ? 'font-semibold' : 'text-white/80'}`}>{text}</p>}
          <div className="relative mx-auto my-4 min-h-0 w-full max-w-[86rem] flex-1 [--pearl:clamp(2.9rem,12.5vw,5rem)] motion-reduce:hidden lg:my-2 lg:[--pearl:min(6.6vw,12.5svh)]">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <path d={`M0 ${hang(0)}Q50 ${hang(0) + 132} 100 ${hang(0)}`} fill="none" stroke={satin ? '#1b0c1c' : '#e9b9a5'} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {items.map((item, index) => {
              const place = (index + 0.5) / items.length;
              const on = index <= active;
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={typeof item === 'string' ? item : item.title}
                  aria-current={index === active}
                  // The pearls that wait lie on each other: only the next one can be chosen.
                  disabled={index > active + 1}
                  onClick={() => go(index)}
                  className="absolute -mt-[calc(var(--pearl)/2)] -ml-[calc(var(--pearl)/2)] size-(--pearl) cursor-pointer rounded-full transition-[left,top,opacity] duration-900 ease-[cubic-bezier(0.3,0.9,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
                  style={on ? { left: `${place * 100}%`, top: `${hang(place)}%` } : { left: `${84 + place * 14}%`, top: `${hang(0.84 + place * 0.14)}%`, opacity: 0.55 }}
                >
                  <span className={`block size-full rounded-full transition-[scale,box-shadow] duration-700 ${index === active ? 'scale-125 bg-[radial-gradient(circle_at_34%_28%,#fff_4%,#f6ffdf_20%,var(--color-lime)_48%,#7fb51d_74%,#4d7410_90%,#a4d94a)] shadow-[0_0_3.5rem_rgb(184_251_60/0.55)]' : `scale-[0.82] ${satin ? 'bg-[radial-gradient(circle_at_34%_28%,#fff_2%,#8d7a90_12%,#2c1a30_42%,#0e0711_74%,#5b3f60_96%)] shadow-[0_0.8rem_1.6rem_rgb(90_10_50/0.5)]' : 'bg-[radial-gradient(circle_at_34%_28%,#fff_5%,#fff4f0_22%,#f1cfd2_50%,#b98a9b_74%,#7b5166_90%,#d9a9b6)] shadow-[0_0.8rem_1.6rem_rgb(0_0_0/0.5)]'}`}`} />
                </button>
              );
            })}
          </div>
          <ol className="grid min-h-[34svh] content-start lg:min-h-[30svh]">
            {items.map((item, index) => (
              <Step key={index} item={item} state={stateOf(index, active)} />
            ))}
          </ol>
        </div>
      </div>
      {(end || action) && (
        <div className="px-5 pb-16 lg:pb-24">
          {end && <p className="mx-auto max-w-[60ch] text-subhead font-semibold">{end}</p>}
          {action && (
            <Button href={action.href} tone={satin ? 'ink' : 'lime'} className="mt-7">
              {action.label}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
