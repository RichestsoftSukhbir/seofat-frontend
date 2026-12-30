'use client';

import { useEffect, useRef, useState } from 'react';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { stateOf } from '@/site/ui/StepText';
import { SwapText, useSwap } from '@/site/ui/SwapText';
import { useSteps } from '@/site/ui/useSteps';
import { Point } from '@/site/ui/Point';
import { useWide } from '../parts/useWide';
import type { Of } from '../types';

type Look = Of<'rooms'>['look'];
type Room = Of<'rooms'>['items'][number];

/** How the next photo opens over the one before. */
const closed: Record<Look, string> = {
  shop: 'circle(0% at 72% 45%)',
  trip: 'inset(0 0 0 100%)',
  camera: 'inset(50% 0 50% 0)',
  browser: 'inset(100% 0 0 0)',
};
const open: Record<Look, string> = { shop: 'circle(125% at 72% 45%)', trip: 'inset(0)', camera: 'inset(0)', browser: 'inset(0)' };

function RoomText({ item, index, active, wide, look }: { item: Room; index: number; active: number; wide: boolean; look: Look }) {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const state = wide ? stateOf(index, active) : seen ? 'in' : 'wait';
  useSwap(root, state);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.25 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  const { title, text, label, points, end, image } = item;
  return (
    <article ref={root} data-swap="wait" className="relative max-lg:overflow-hidden max-lg:rounded-3xl max-lg:bg-[#241026] max-lg:visible! motion-reduce:visible! lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-reduce:mb-10">
      <div className={`relative aspect-4/3 overflow-hidden md:aspect-video ${wide ? 'motion-safe:hidden' : ''}`}>
        <img src={image} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_45%,#241026_99%)]" />
      </div>
      <div className={`relative flex h-full flex-col px-5 pb-8 max-lg:-mt-14 md:max-lg:px-10 lg:w-[68%] lg:justify-end lg:px-12 lg:text-shadow-[0_1px_16px_rgb(14_7_17/0.9)] ${look === 'browser' ? 'lg:pb-10 short:pb-7' : 'lg:pb-14 short:pb-10'}`}>
        <h3 className="font-display text-[clamp(2.1rem,9.4vw,3.6rem)] leading-[1.06] text-balance uppercase lg:text-[min(4.6vw,9svh)]">
          <SwapText by="letter" text={title} start={0.3} />
        </h3>
        {text && (
          <p className={`mt-3 max-w-[64ch] lg:text-lead short:text-body short:leading-normal`}>
            {/* Links cannot be cut into words. */}
            {text.includes('](') ? <Rich text={text} /> : <SwapText by="line" text={text} start={0.5} />}
          </p>
        )}
        {label && <p className="mt-4 font-semibold text-lime">{label}</p>}
        {points && (
          <ul className={`mt-2 grid gap-x-10 lg:max-w-[68rem] lg:grid-cols-2 ${points.length > 4 ? '' : 'sm:grid-cols-2'}`}>
            {points.map((point, place) => (
              <li key={point} style={{ transitionDelay: state === 'in' ? `${0.6 + place * 0.07}s` : '0s' }} className={`border-t border-white/25 py-2.5 leading-snug transition-[opacity,translate] duration-600 ease-out short:py-2 short:text-base short:leading-snug ${state === 'in' ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'}`}>
                <Point text={point} />
              </li>
            ))}
          </ul>
        )}
        {end && (
          <p style={{ transitionDelay: state === 'in' ? '1.1s' : '0s' }} className={`mt-3 max-w-[70ch] text-white/85 transition-opacity duration-600 short:mt-2 short:text-base ${state === 'in' ? '' : 'motion-safe:opacity-0'}`}>
            <Rich text={end} />
          </p>
        )}
      </div>
    </article>
  );
}

/** Every service has a photo that fills the screen and fades into the dark, with its words on the fade. On phones they are cards below each other. */
export function Rooms({ look, title, text, items }: Of<'rooms'>) {
  const hold = useRef<HTMLDivElement>(null);
  const wide = useWide();
  const { active, go } = useSteps(hold, items.length, true);
  const framed = look === 'browser';

  return (
    <section className="bg-[#151923] text-white">
      <div className="px-5 pt-16 pb-9 md:px-12 lg:pt-24 lg:pb-12">
        <RevealHeadline size="title" accent="text-rose" lines={[title]} className="text-balance max-md:text-[clamp(2.5rem,11.6vw,4rem)] lg:text-[clamp(3rem,5.6vw,7rem)]" />
        {text && <p className="mt-4 max-w-[80ch] text-lead text-white/80">{text}</p>}
      </div>
      <div ref={hold} className="lg:motion-safe:h-(--track)" style={{ '--track': `${items.length * 85 + 60}svh` } as React.CSSProperties}>
        <div className={`px-3 pb-14 md:px-12 lg:overflow-hidden lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:p-0 ${framed ? 'lg:px-12 lg:pt-25 lg:pb-8 short:pt-22 short:pb-5' : ''}`}>
          <div className={`relative h-full ${framed ? 'lg:flex lg:flex-col lg:overflow-hidden lg:rounded-2xl lg:shadow-[0_2rem_6rem_rgb(255_79_147/0.25)] lg:ring-1 lg:ring-white/20' : ''}`}>
            {framed && (
              // The tabs of the browser: one for every service.
              <div className="flex h-12 shrink-0 items-end gap-1 bg-[#2a1a2d] pr-4 pl-24 max-lg:hidden motion-reduce:hidden">
                <span aria-hidden className="absolute top-4.5 left-5 flex gap-2">
                  {['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'].map((color) => (
                    <i key={color} className={`size-3 rounded-full ${color}`} />
                  ))}
                </span>
                {items.map(({ title: name }, index) => (
                  <button key={name} type="button" aria-label={name} aria-current={index === active} onClick={() => go(index)} className={`h-9.5 min-w-0 flex-1 cursor-pointer truncate rounded-t-xl px-3 text-left text-[0.8125rem] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime ${index === active ? 'bg-[#151923] text-white' : 'text-white/75 hover:bg-white/10'}`}>
                    {name}
                  </button>
                ))}
              </div>
            )}
            <div className="relative h-full min-h-0 flex-1">
              <div aria-hidden className="absolute inset-0 max-lg:hidden motion-reduce:hidden">
                {items.map(({ image }, index) => (
                  <img
                    key={image}
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 size-full object-cover ${look === 'shop' || look === 'trip' ? 'brightness-130' : ''} transition-[clip-path,visibility] duration-1000 ease-[cubic-bezier(0.7,0,0.2,1)]`}
                    style={{ clipPath: index <= active ? open[look] : closed[look], visibility: index > active || index < active - 1 ? 'hidden' : 'visible' }}
                  />
                ))}
                <span className="absolute inset-0 bg-[linear-gradient(90deg,rgb(14_7_17/0.88)_10%,rgb(14_7_17/0.64)_45%,transparent_76%),linear-gradient(transparent_50%,rgb(14_7_17/0.7))]" />
                {look === 'camera' && (
                  <>
                    <i className="absolute top-26 right-10 size-16 border-t-2 border-r-2 border-white/85" />
                    <i className="absolute right-10 bottom-10 size-16 border-r-2 border-b-2 border-white/85" />
                    <i className="absolute top-32 right-17 size-4 rounded-full bg-[#ff2d3f] motion-safe:animate-pulse" />
                    <i key={active} className="absolute inset-0 bg-white opacity-0 motion-safe:animate-[camera-flash_0.5s_ease-out]" />
                  </>
                )}
              </div>
              <div className="grid gap-6 md:gap-10 lg:motion-safe:h-full">
                {items.map((item, index) => (
                  <RoomText key={item.title} {...{ item, index, active, wide, look }} />
                ))}
              </div>
              {!framed && (
                <div className="absolute top-1/2 right-10 grid -translate-y-1/2 gap-1 max-lg:hidden motion-reduce:hidden">
                  {items.map(({ title: name }, index) => (
                    <button key={name} type="button" aria-label={name} aria-current={index === active} onClick={() => go(index)} className="group flex h-8 w-14 cursor-pointer items-center justify-end focus-visible:outline-2 focus-visible:outline-white">
                      <i className={`h-1 rounded-full transition-[width,background-color] duration-500 ${index === active ? 'w-12 bg-lime' : 'w-6 bg-white/60 group-hover:w-9'}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
