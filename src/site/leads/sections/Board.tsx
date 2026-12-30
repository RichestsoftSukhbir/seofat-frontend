'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState, useSyncExternalStore } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { RollingNumber } from '@/site/ui/RollingNumber';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { useSteps } from '@/site/ui/useSteps';
import { compare, scores, weeks } from '../parts/sample-leads';
import { stageColors, WeekChart } from '../parts/WeekChart';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const tones = ['bg-white/12', 'bg-sky/25', 'bg-lime text-ink'];
const panel = 'rounded-[1em] bg-white/[0.055] p-[1em]';
/** Last week on the chart and number of leads in the list, step by step. */
const lastWeek = [2, 4, 6, 7];
const arrived = [4, 5, 6, 6];

const calm = '(prefers-reduced-motion: reduce)';
const listen = (change: () => void) => {
  const query = matchMedia(calm);
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
};

/**
 * The dashboard. It lies back at first and stands up; then every bit of scrolling is some weeks of leads: the numbers roll, the lines grow, leads come in and go through their stages.
 * Then the second text comes and the tabs go through what can be compared. Phones show the lines first and the comparison after them.
 */
export function Board({ first, second, rows, stages, columns, views, action }: Of<'board'>) {
  const root = useRef<HTMLDivElement>(null);
  const still = useSyncExternalStore(listen, () => matchMedia(calm).matches, () => false);
  const { active } = useSteps(root, 7);
  const [chosen, setChosen] = useState({ view: 0, step: -1 });

  const step = still ? 3 : Math.min(3, active);
  const comparing = active > 3;
  const view = chosen.step === active ? chosen.view : Math.max(0, active - 4);
  const week = lastWeek[step];
  const count = arrived[step];
  const sums = [0, 1, 2].map((kind) => weeks.slice(0, week + 1).reduce((sum, numbers) => sum + numbers[kind], 0));
  const { bars, unit } = compare(rows, views[view].by);
  const longest = Math.max(...bars.map(({ value }) => value));

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('[data-screen]', { rotationX: 34, scale: 0.86, transformPerspective: 1600 }, { rotationX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top top', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  const texts = second ? [first, second] : [first];
  const later = comparing && !!second;
  return (
    <section className="bg-ink text-white">
      <div ref={root} className="motion-safe:h-[360svh]">
        <div className="flex flex-col justify-center gap-6 overflow-hidden px-5 py-20 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-0 motion-safe:pt-16 md:px-12 lg:grid lg:grid-cols-[29vw_1fr] lg:items-center lg:gap-[3vw] lg:motion-safe:pt-16">
          <div className="grid">
            {texts.map(({ title, text }, index) => (
              <div key={title} className={`transition-[opacity,translate,visibility] duration-500 motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:mb-8 ${later === !!index ? 'delay-200' : index ? 'motion-safe:invisible motion-safe:translate-y-8 motion-safe:opacity-0' : 'motion-safe:invisible motion-safe:-translate-y-8 motion-safe:opacity-0'}`}>
                <RevealHeadline size="heading" lines={[title]} className="text-balance max-lg:text-[clamp(1.9rem,8vw,3.5rem)] lg:text-[min(3.5vw,7.6svh)]" />
                <p className="mt-3 leading-normal text-white/85 max-md:text-[0.95rem] max-md:leading-snug lg:mt-4 lg:text-[min(1.2vw,2.5svh)]">{text}</p>
              </div>
            ))}
          </div>

          <div data-screen role="group" aria-label="Dashboard with sample data" className="rounded-2xl bg-[#0b0f18] text-[clamp(0.6875rem,2.85vw,1.05rem)] shadow-[0_3rem_6rem_rgb(0_0_0/0.55)] ring-1 ring-white/18 will-change-transform lg:rounded-3xl lg:text-[min(1.08vw,1.92svh)]">
            <div className="flex items-center gap-[0.6em] border-b border-white/10 px-[1.3em] py-[0.8em]">
              <img src="/assets/images/seo-fat.svg" alt="" className="h-[1.25em]" />
              <span className="ml-auto text-[0.9em] text-white/65">Sample data</span>
            </div>

            <div className="grid gap-[0.7em] p-[0.9em] lg:grid-cols-[1.3fr_1fr]">
              {/* How many leads reached each stage, and the quality of the ones in the list. */}
              <div className="grid grid-cols-4 gap-[0.7em] lg:col-span-2">
                {stages.map((stage, kind) => (
                  <div key={stage} className={`${panel} flex flex-col max-lg:p-[0.75em]`}>
                    <span className="flex items-center gap-[0.45em] whitespace-nowrap text-white/75">
                      <span style={{ background: stageColors[kind] }} className="size-[0.6em] shrink-0 rounded-full max-md:hidden" />
                      {stage}
                    </span>
                    <span className="mt-[0.15em] text-[2em] leading-[1.1] font-semibold lg:text-[2.3em]">
                      <RollingNumber value={String(sums[kind])} />
                    </span>
                    <span aria-hidden className="mt-[0.5em] h-[0.3em] overflow-hidden rounded-full bg-white/12">
                      <span style={{ background: stageColors[kind], transform: `scaleX(${sums[kind] / sums[0]})` }} className="block size-full origin-left rounded-full transition-transform duration-1000" />
                    </span>
                  </div>
                ))}
                <Quality label={columns[3]} score={Math.round(scores.slice(0, count).reduce((sum, score) => sum + score, 0) / count)} />
              </div>

              <div className="grid lg:contents">
                <div className={`${panel} flex h-[15em] flex-col gap-[0.8em] transition-[opacity,visibility] duration-500 motion-safe:max-lg:col-start-1 motion-safe:max-lg:row-start-1 motion-reduce:max-lg:mb-[0.7em] ${comparing ? 'motion-safe:max-lg:invisible motion-safe:max-lg:opacity-0' : ''}`}>
                  <span className="font-semibold">Leads per week</span>
                  <WeekChart now={week} stages={stages} />
                </div>

                <div className={`${panel} flex h-[15em] flex-col transition-[opacity,visibility] duration-500 motion-safe:max-lg:col-start-1 motion-safe:max-lg:row-start-1 ${comparing ? '' : 'motion-safe:max-lg:invisible motion-safe:max-lg:opacity-0'}`}>
                  <div className="grid grid-cols-3 rounded-full bg-black/35 p-[0.2em]">
                    {views.map(({ name }, index) => (
                      <button key={name} type="button" aria-pressed={view === index} onClick={() => setChosen({ view: index, step: active })} className={`min-h-6 cursor-pointer rounded-full px-[0.3em] py-[0.35em] text-[0.92em] font-semibold whitespace-nowrap transition-colors duration-300 ${view === index ? 'bg-lime text-ink' : 'text-white/75 hover:text-white'}`}>
                        {name}
                      </button>
                    ))}
                  </div>
                  <ul key={view} className="mt-[0.7em] flex flex-1 flex-col justify-around">
                    {bars.map(({ name, value }, index) => (
                      <li key={name} className="group grid grid-cols-[9.8em_1fr] items-center gap-[0.7em] leading-none">
                        <span className="truncate text-white/80 transition-colors group-hover:text-white">{name}</span>
                        <span className="flex items-center gap-[0.6em]">
                          <span aria-hidden style={{ width: `${(value / longest) * 80}%`, transitionDelay: `${index * 60}ms` }} className="h-[0.75em] origin-left rounded-r-[4px] bg-lime transition-[scale] duration-700 ease-out motion-safe:starting:scale-x-0" />
                          <span className="font-semibold tabular-nums">
                            {unit}
                            {value}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* The newest lead is on top; older ones are further on their way. */}
              <div className={`${panel} max-lg:[@media(max-height:50rem)]:hidden lg:col-span-2`}>
                <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1.08fr)_minmax(0,1.15fr)_minmax(0,0.68fr)] gap-x-[0.5em] lg:grid-cols-[1.5fr_1.1fr_1.1fr_0.75fr] lg:gap-x-[1em] pb-[0.5em] text-white/65">
                  {columns.map((column) => (
                    <span key={column}>{column}</span>
                  ))}
                </div>
                <div className="h-[7.8em] overflow-hidden lg:h-[10.4em]">
                  <div className="transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: `translateY(${(count - rows.length) * 2.6}em)` }}>
                    {rows
                      .map(([name, source], index) => {
                        const stage = Math.max(0, Math.min(2, Math.floor((count - 1 - index + step) / 2)));
                        return (
                          <div key={name} className="grid h-[2.6em] grid-cols-[1.5fr_1.1fr_1.1fr_0.75fr] items-center gap-x-[0.7em] lg:grid-cols-[1.5fr_1.1fr_1.1fr_0.75fr] lg:gap-x-[1em] border-t border-white/8">
                            <strong className="truncate text-[0.94em] font-semibold lg:text-[1em]">{name}</strong>
                            <span className="truncate text-white/80">{source}</span>
                            <span className={`w-fit rounded-full px-[0.6em] py-[0.2em] text-[0.88em] lg:px-[0.8em] lg:text-[0.92em] font-semibold whitespace-nowrap transition-colors duration-500 ${tones[stage]}`}>{stages[stage]}</span>
                            <span className="flex items-center gap-[0.6em]">
                              <span className="w-[1.4em] font-semibold tabular-nums">{scores[index]}</span>
                              <span aria-hidden className="h-[0.35em] flex-1 overflow-hidden rounded-full bg-white/12">
                                <span style={{ width: `${scores[index]}%` }} className="block h-full rounded-full bg-lime" />
                              </span>
                            </span>
                          </div>
                        );
                      })
                      .reverse()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {action && (
        <div className="px-5 pb-16 md:px-12">
          <Button href={action.href} tone="lime">
            {action.label}
          </Button>
        </div>
      )}
    </section>
  );
}

/** The average quality as a ring. */
function Quality({ label, score }: { label: string; score: number }) {
  return (
    <div className={`${panel} flex items-center justify-between gap-[0.5em] max-lg:p-[0.75em]`}>
      <div>
        <span className="text-white/75">{label}</span>
        <span className="mt-[0.15em] block text-[2em] leading-[1.1] font-semibold lg:text-[2.3em]">
          <RollingNumber value={String(score)} />
        </span>
      </div>
      <svg aria-hidden viewBox="0 0 40 40" className="size-[4em] -rotate-90 max-lg:hidden">
        <circle cx="20" cy="20" r="16" fill="none" strokeWidth="5" className="stroke-lime/15" />
        <circle cx="20" cy="20" r="16" fill="none" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray={`${score} 100`} className="stroke-lime transition-[stroke-dasharray] duration-1000" />
      </svg>
    </div>
  );
}
