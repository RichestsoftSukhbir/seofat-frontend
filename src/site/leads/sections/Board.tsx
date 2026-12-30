'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

/** Lengths of the bars. They stand for nothing: the page names no numbers. */
const bars = [86, 62, 74, 48, 91, 57];
const tones = ['bg-white/12 text-white', 'bg-sky/25 text-white', 'bg-lime text-ink'];

/** The dashboard with the leads. It lies back at first and stands up while leads come in and go through their stages; the last step turns to its second page. */
export function Board({ first, second, rows, stages, columns, views, action }: Of<'board'>) {
  const root = useRef<HTMLDivElement>(null);
  const { active } = useSteps(root, second ? 5 : 4);
  const compare = active > 3;

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('[data-screen]', { rotationX: 38, rotationY: -20, rotationZ: 5, scale: 0.86, transformPerspective: 1600 }, { rotationX: 0, rotationY: -7, rotationZ: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: '+=130%', scrub: 0.5 } });
      });
    },
    { scope: root },
  );

  const texts = second ? [first, second] : [first];
  return (
    <section className="bg-ink text-white">
      <div ref={root} className="motion-safe:h-[360svh]">
        <div className="flex flex-col justify-center gap-7 overflow-hidden px-5 py-20 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-0 motion-safe:pt-16 md:px-12 lg:grid lg:grid-cols-[34vw_1fr] lg:items-center lg:gap-[4vw] lg:motion-safe:pt-14">
          <div className="grid">
            {texts.map(({ title, text }, index) => (
              <div key={title} className={`transition-[opacity,translate,visibility] duration-500 motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:mb-8 ${compare === !!index ? 'delay-200' : index ? 'motion-safe:invisible motion-safe:translate-y-8 motion-safe:opacity-0' : 'motion-safe:invisible motion-safe:-translate-y-8 motion-safe:opacity-0'}`}>
                <RevealHeadline size="heading" lines={[title]} className="text-balance max-lg:text-[clamp(2rem,8.6vw,3.5rem)] lg:text-[min(3.9vw,8.4svh)]" />
                <p className="mt-4 leading-normal text-white/85 lg:text-lead">{text}</p>
              </div>
            ))}
          </div>
          <div data-screen aria-hidden className="relative overflow-hidden rounded-2xl bg-[#0b0f18] shadow-[0_3rem_6rem_rgb(0_0_0/0.55)] ring-1 ring-white/18 will-change-transform lg:rounded-3xl lg:text-[min(1.12vw,2.1svh)]">
            <div className="flex items-center gap-[0.5em] border-b border-white/10 px-[1.3em] py-[0.9em]">
              <img src="/assets/images/seo-fat.svg" alt="" className="h-[1.3em]" />
              <span className="ml-auto size-[0.6em] rounded-full bg-lime motion-safe:animate-pulse" />
            </div>
            <div className="grid">
              <div className={`col-start-1 row-start-1 p-[1.3em] text-[clamp(0.6875rem,2.9vw,1rem)] transition-[opacity,scale] duration-500 lg:text-[1em] ${compare ? 'scale-95 opacity-0' : ''}`}>
                <div className="grid grid-cols-[1.25fr_1.05fr_1fr_0.8fr] gap-x-[1em] px-[0.8em] pb-[0.7em] text-white/70">
                  {columns.map((column) => (
                    <span key={column}>{column}</span>
                  ))}
                </div>
                {rows.map(([name, source], index) => {
                  // Leads come in from below; older ones are further on their way.
                  const stage = Math.max(-1, Math.min(2, active - Math.floor(index / 2)));
                  const here = active * 2 + 2 > index;
                  return (
                    <div key={name} style={{ transitionDelay: `${(index % 2) * 140}ms` }} className={`mt-[0.5em] grid grid-cols-[1.25fr_1.05fr_1fr_0.8fr] items-center gap-x-[1em] rounded-[0.7em] bg-white/6 px-[0.8em] py-[0.72em] transition-[opacity,translate] duration-700 ${here ? '' : 'motion-safe:translate-y-[1.6em] motion-safe:opacity-0'}`}>
                      <strong className="font-semibold">{name}</strong>
                      <span className="text-white/80">{source}</span>
                      <span className={`w-fit rounded-full px-[0.8em] py-[0.25em] font-semibold transition-colors duration-500 ${tones[Math.max(0, stage)]}`}>{stages[Math.max(0, stage)]}</span>
                      <span className="h-[0.5em] overflow-hidden rounded-full bg-white/12">
                        <span className="block h-full origin-left rounded-full bg-lime transition-transform duration-1000" style={{ transform: `scaleX(${stage > 0 ? bars[index] / 100 : 0.06})` }} />
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className={`col-start-1 row-start-1 grid gap-[0.7em] p-[1.3em] transition-[opacity,scale] duration-500 lg:grid-rows-3 ${compare ? 'delay-150' : 'scale-105 opacity-0'}`}>
                {views.map((view, index) => (
                  <div key={view} className="flex flex-col justify-between rounded-[0.8em] bg-white/6 px-[1em] py-[0.8em]">
                    <span className="font-semibold">{view}</span>
                    <span className="flex h-[3.2em] items-end gap-[0.5em]">
                      {[...bars, ...bars].map((bar, place) => (
                        <span key={place} style={{ height: `${(bar * (place + 3 + index * 5)) % 78 + 20}%`, transitionDelay: `${place * 35}ms` }} className={`flex-1 origin-bottom rounded-[0.2em] transition-transform duration-700 ${(place + index) % 5 === 2 ? 'bg-lime' : 'bg-white/25'} ${compare ? '' : 'scale-y-0'}`} />
                      ))}
                    </span>
                  </div>
                ))}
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
