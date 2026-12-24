'use client';

import { useRef } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';
import { stateOf } from '@/site/ui/StepText';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

function Step({ item, labels, state }: { item: Of<'dial'>['items'][number]; labels: [string, string]; state: SwapState }) {
  const root = useRef<HTMLElement>(null);
  useSwap(root, state);
  return (
    <article ref={root} data-swap="wait" className="motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:visible! motion-reduce:py-6">
      <h3 className="font-display text-[clamp(1.9rem,8vw,2.75rem)] leading-[1.08] text-balance uppercase lg:text-[min(4vw,7.4svh)]">
        <SwapText by="letter" text={item.title} start={0.2} />
      </h3>
      {[item.problem, item.help].map((text, index) => (
        <div key={index} className={index ? 'mt-5 lg:mt-6 short:mt-4' : 'mt-4 lg:mt-6 short:mt-4'}>
          <h4 className={`font-semibold ${index ? 'text-lime' : 'text-rose'}`}>
            <SwapText by="line" text={labels[index]} start={0.3 + index * 0.35} />
          </h4>
          <p className={`mt-1 leading-normal max-lg:text-base lg:text-lead short:text-body short:leading-normal ${index ? 'font-semibold' : 'text-white/75'}`}>
            <SwapText by="line" text={text} start={0.35 + index * 0.35} />
          </p>
        </div>
      ))}
    </article>
  );
}

/** The dial of a safe, so big that only its upper part fits the screen. It turns to each number, and the text stands on its face. */
export function Dial({ title, text, labels, items }: Of<'dial'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);
  const angle = 360 / items.length;

  return (
    <section className="bg-plum text-white">
      <div className="px-5 pt-16 text-center md:px-12 lg:pt-24">
        <RevealHeadline size="title" accent="text-lime" lines={[title]} className="mx-auto text-balance lg:max-w-[24ch] lg:text-[clamp(3rem,5.4vw,6.5rem)]" />
        <p className="mx-auto mt-5 max-w-[62ch] text-lead text-white/80">{text}</p>
      </div>
      <div ref={hold} className="motion-safe:h-[400svh] motion-safe:lg:h-[480svh]">
        <div className="relative overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
          <div aria-hidden className="absolute top-[11svh] left-1/2 size-[max(168vw,118svh)] -translate-x-1/2 motion-reduce:hidden lg:top-[13svh] lg:size-[max(100vw,150svh)]">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_0%,#8f2f61,#4c1236_30%,#2b0a21_60%)] shadow-[0_-1.5rem_6rem_rgb(255_79_147/0.35),inset_0_2px_0_rgb(255_255_255/0.25)]" />
            <div className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.3,1.25,0.4,1)] will-change-transform" style={{ transform: `rotate(${-active * angle}deg)` }}>
              <div className="absolute inset-[1.2%] rounded-full bg-[repeating-conic-gradient(from_-0.25deg,rgb(255_230_236/0.75)_0_0.5deg,transparent_0.5deg_3.6deg)] [mask-image:radial-gradient(closest-side,transparent_96.5%,#000_96.7%)]" />
              {items.map((item, index) => (
                <span key={item.title} className="absolute inset-0 text-center" style={{ transform: `rotate(${index * angle}deg)` }}>
                  <span className={`absolute top-[3.6%] left-1/2 -translate-x-1/2 font-display text-[clamp(2.5rem,5vw,5rem)] leading-none transition-colors duration-500 ${index === active ? 'text-lime' : 'text-white/45'}`}>{index + 1}</span>
                </span>
              ))}
            </div>
            <div className="absolute inset-[10.5%] rounded-full bg-[radial-gradient(circle_at_50%_0%,#3c1230,#1b0c1c_45%)] shadow-[0_0_0_2px_rgb(255_79_147/0.5),0_0_4rem_rgb(0_0_0/0.7)] lg:inset-[9.5%]" />
            <span className="absolute -top-3 left-1/2 h-8 w-6 -translate-x-1/2 bg-lime [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          </div>
          <div className="relative mx-auto grid max-w-[60rem] px-5 text-center motion-safe:pt-[calc(11svh+max(168vw,118svh)*0.105+3rem)] motion-safe:lg:pt-[calc(13svh+max(100vw,150svh)*0.095+8svh)] md:px-12">
            {items.map((item, index) => (
              <Step key={item.title} item={item} labels={labels} state={stateOf(index, active)} />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-5 flex justify-center gap-1 motion-reduce:hidden lg:bottom-6">
            {items.map(({ title: name }, index) => (
              <button key={name} type="button" aria-label={name} aria-current={index === active} onClick={() => go(index)} className="group grid h-8 cursor-pointer place-items-center px-1 focus-visible:outline-2 focus-visible:outline-white">
                <span className={`h-1.5 rounded-full transition-all duration-500 ${index === active ? 'w-9 bg-lime' : 'w-4 bg-white/25 group-hover:bg-white/60'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
