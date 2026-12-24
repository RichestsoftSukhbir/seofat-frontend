'use client';

import { useRef, useState } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { stateOf } from '@/site/ui/StepText';
import { SwapText, type SwapState, useSwap } from '@/site/ui/SwapText';
import { useSteps } from '@/site/ui/useSteps';
import type { Of } from '../types';

const strips = 9;
type Project = Of<'billboard'>['items'][number];

/** One strip of a photo. All strips side by side show the whole photo. */
function Side({ image, strip, back = false }: { image: string; strip: number; back?: boolean }) {
  return (
    <span className={`absolute inset-0 overflow-hidden backface-hidden ${back ? '[transform:rotateY(180deg)]' : ''}`}>
      <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-y-0 h-full max-w-none object-cover" style={{ width: `${strips * 100}%`, left: `${-strip * 100}%` }} />
    </span>
  );
}

/** A rotating billboard: the photo is cut into strips, and they turn around one after the other to show the next one. */
function Board({ image }: { image: string }) {
  const [sides, setSides] = useState({ turns: 0, front: image, back: image });
  const shown = sides.turns % 2 ? sides.back : sides.front;
  // The new photo goes on the side that nobody sees, then everything turns by half.
  if (image !== shown) setSides({ ...sides, turns: sides.turns + 1, [sides.turns % 2 ? 'front' : 'back']: image });

  return (
    <div aria-hidden className="absolute inset-0 flex [perspective:90rem]">
      {Array.from({ length: strips }, (_, strip) => (
        <span
          key={strip}
          className="relative -mr-px h-full flex-1 transition-transform duration-900 ease-[cubic-bezier(0.6,0,0.2,1)] [transform-style:preserve-3d]"
          style={{ transform: `rotateY(${sides.turns * 180}deg)`, transitionDelay: `${strip * 55}ms` }}
        >
          <Side image={sides.front} strip={strip} />
          <Side image={sides.back} strip={strip} back />
        </span>
      ))}
    </div>
  );
}

function Story({ item, state }: { item: Project; state: SwapState }) {
  const root = useRef<HTMLElement>(null);
  useSwap(root, state);
  return (
    <article ref={root} data-swap="wait" className="motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:visible! motion-reduce:rounded-3xl motion-reduce:bg-white/8 motion-reduce:p-6">
      <img src={item.image} alt="" loading="lazy" className="mb-6 hidden aspect-4/3 w-full rounded-2xl object-cover motion-reduce:block" />
      <div className="flex items-center gap-4 lg:gap-5">
        <img
          src={item.logo}
          alt={`${item.title} logo`}
          width={131}
          height={92}
          loading="lazy"
          className={`h-14 w-20 rounded-xl bg-black object-contain ring-1 ring-white/15 transition-[opacity,scale] duration-500 lg:h-[5.2rem] lg:w-[7.4rem] short:h-16 short:w-23 ${state === 'in' ? 'delay-300' : 'motion-safe:scale-75 motion-safe:opacity-0'}`}
        />
        <h3 className="font-display text-[clamp(1.6rem,7vw,2.25rem)] leading-[1.1] uppercase lg:text-[min(2.9vw,3.25rem)]">
          <SwapText by="letter" text={item.title} start={0.25} />
        </h3>
      </div>
      <p aria-hidden className="mt-3 font-display text-[4rem] leading-none text-lime lg:mt-6 lg:text-[min(8.4vw,17svh)] max-md:[@media(max-height:46rem)]:mt-2 max-md:[@media(max-height:46rem)]:text-[3rem] short:mt-4">
        <SwapText by="letter" text={item.value} start={0.35} />
      </p>
      <p aria-hidden className="font-semibold lg:text-lead">
        <SwapText by="line" text={item.label} start={0.5} />
      </p>
      <p className="mt-2 leading-normal text-white/80 max-lg:text-[0.9375rem] lg:mt-4 short:mt-3 short:text-base short:leading-normal">
        <SwapText by="line" text={item.text} start={0.5} />
      </p>
    </article>
  );
}

/** Projects on a big rotating billboard. Beside it the logo, the one number that counts and the story; below them small photos to jump to a project. */
export function Billboard({ title, text, items }: Of<'billboard'>) {
  const hold = useRef<HTMLDivElement>(null);
  const { active, go } = useSteps(hold, items.length);
  const intro = (
    <>
      <RevealHeadline size="heading" accent="text-rose" lines={[title]} className="px-2 text-balance md:px-0 max-lg:text-[clamp(2.75rem,11vw,5rem)] lg:text-[min(4.4vw,8.4svh)]" />
      <p className="mt-3 max-w-[95ch] px-2 text-white/80 max-lg:text-base md:px-0 short:text-base">{text}</p>
    </>
  );

  return (
    <section className="bg-[linear-gradient(#3a0f2c,var(--color-ink)_22%)] text-white">
      <div className="px-3 pt-16 md:px-12 lg:hidden">{intro}</div>
      <div ref={hold} className="motion-safe:h-[330svh] motion-safe:lg:h-[380svh]">
        <div className="flex flex-col px-3 pt-22 pb-4 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:px-12 lg:pt-25 lg:pb-9">
          <div className="max-lg:hidden">{intro}</div>
          <div className="flex min-h-0 flex-1 flex-col lg:mt-8 lg:grid lg:grid-cols-[1.32fr_1fr] lg:gap-[4vw] short:mt-5">
            <div className="relative h-[34svh] shrink-0 max-md:[@media(max-height:46rem)]:h-[27svh] md:max-lg:h-[46svh] overflow-hidden rounded-3xl bg-black shadow-[0_2rem_5rem_rgb(0_0_0/0.5)] motion-reduce:hidden lg:h-auto">
              <Board image={items[active].image} />
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-between px-2 pt-5 md:px-0 lg:pt-0 motion-reduce:lg:col-span-2">
              <div className="grid motion-reduce:gap-5 motion-reduce:lg:grid-cols-3">
                {items.map((item, index) => (
                  <Story key={item.title} item={item} state={stateOf(index, active)} />
                ))}
              </div>
              <div className="mt-4 grid grid-cols-6 gap-2 motion-reduce:hidden lg:gap-3">
                {items.map(({ title: name, image }, index) => (
                  <button key={name} type="button" aria-label={name} aria-current={index === active} onClick={() => go(index)} className="group cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <img src={image} alt="" loading="lazy" decoding="async" className={`aspect-square w-full rounded-xl object-cover transition-[opacity,box-shadow,translate] duration-500 lg:aspect-4/3 ${index === active ? '-translate-y-1 shadow-[0_0_0_3px_var(--color-lime)]' : 'opacity-65 group-hover:opacity-100'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
