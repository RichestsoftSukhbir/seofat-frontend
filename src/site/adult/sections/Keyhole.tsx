'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { Headline } from '@/site/ui/Headline';
import { Rich } from '@/site/ui/Rich';
import { type Hole, Silk } from '../parts/Silk';
import type { Of } from '../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** The opening: silk with a keyhole and light behind it. The scroll shows the texts, then goes through the keyhole into the bright room. */
export function Keyhole({ title, texts, action, inside }: Of<'keyhole'>) {
  const root = useRef<HTMLElement>(null);
  const hole = useRef<Hole>({ x: 0, y: 0, size: 0 });
  const cover = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const zoom = { at: 0 };
      const place = () => {
        const { clientWidth: width, clientHeight: height } = root.current!.querySelector('[data-screen]')!;
        const wide = width >= 1024;
        const from = wide ? { x: width * 0.77, y: height * 0.4, size: height * 0.135 } : { x: width / 2, y: height * 0.2, size: height * 0.075 };
        const full = Math.hypot(width, height) * 0.62;
        const move = Math.min(1, zoom.at * 1.6);
        hole.current.x = from.x + (width / 2 - from.x) * move;
        hole.current.y = from.y + (height / 2 - from.y) * move;
        // Growing by the same factor all the time feels like walking towards it.
        hole.current.size = from.size * (full / from.size) ** zoom.at;
      };
      place();
      addEventListener('resize', place);

      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const select = gsap.utils.selector(root);
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: select('[data-track]'), start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
        });
        timeline.to(select('[data-copy]'), { yPercent: -18, autoAlpha: 0, duration: 0.09, ease: 'power1.in' }, 0.03);
        const parts = select('[data-text]');
        const step = 0.46 / parts.length;
        parts.forEach((text, index) => {
          const from = 0.13 + index * step;
          timeline.fromTo(text, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.05, ease: 'power2.out' }, from);
          timeline.to(text, { autoAlpha: 0, y: -40, duration: 0.05, ease: 'power1.in' }, from + step - 0.05);
        });
        timeline.to(zoom, { at: 1, duration: 0.3, ease: 'power1.in', onUpdate: place }, 0.56);
        timeline.to(cover.current, { opacity: 0, duration: 0.1 }, 0.66);
        timeline.fromTo(select('[data-inside]'), { scale: 0.82 }, { scale: 1, duration: 0.3, ease: 'power1.out' }, 0.58);
        // Until somebody goes in, only light comes through the keyhole.
        timeline.fromTo(select('[data-inside]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08, immediateRender: true }, 0.6);
        timeline.fromTo(select('[data-point]'), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.07, stagger: 0.018, ease: 'power2.out', immediateRender: true }, 0.74);
        timeline.to({}, { duration: 0.01 }, 0.99);
      });
      return () => removeEventListener('resize', place);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-blush text-ink">
      <div data-track className="motion-safe:h-[430svh]">
        <div data-screen className="relative overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
          {/* The room behind the silk. With reduced motion it follows below the opening. */}
          <div className="flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#fff,var(--color-blush)_70%)] px-5 text-center motion-safe:absolute motion-safe:inset-0 motion-reduce:pt-[calc(100svh+5rem)] motion-reduce:pb-10 md:px-12">
            <div data-inside className="flex flex-col items-center">
              <Headline size="title" lines={[inside.title]} accent="text-[#d81b60]" className="text-balance lg:max-w-[16ch] short:text-[6vw]" />
              <p className="mt-5 max-w-[52ch] text-lead font-semibold text-balance">{inside.text}</p>
              <ul className="mt-7 grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
                {inside.points.map((point) => (
                  <li key={point} data-point className="grid min-h-20 place-items-center rounded-2xl bg-plum px-4 py-3 font-semibold text-balance text-white shadow-[0_1rem_2rem_rgb(216_27_96/0.25)] max-md:text-base max-md:leading-snug md:px-6">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="absolute inset-x-0 top-0 h-svh text-white motion-safe:pointer-events-none">
            <div ref={cover} aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,#1a0413,#7d1040_45%,#2a0620_70%,#9b1450)]" />
            <Silk hole={hole} onReady={() => cover.current && (cover.current.style.visibility = 'hidden')} />
            <div aria-hidden data-copy className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_4_16/0.72),transparent_62%)] max-lg:bg-[linear-gradient(transparent_28%,rgb(18_4_16/0.8)_62%)]" />
            <div data-copy className="pointer-events-auto absolute inset-x-0 bottom-0 px-5 pb-12 md:px-12 md:pb-14 lg:inset-y-0 lg:right-auto lg:flex lg:w-[66%] lg:flex-col lg:justify-end">
              <Headline as="h1" size="hero" lines={title} className="rise max-lg:text-[clamp(2rem,9.6vw,5.5rem)] lg:text-[min(6.1vw,13svh)] lg:whitespace-nowrap" />
              <Button href={action.href} tone="lime" className="mt-7 self-start max-md:px-5 max-md:text-[clamp(0.8125rem,3.4vw,1rem)]">
                {action.label}
              </Button>
            </div>
            <div className="absolute inset-x-0 bottom-0 grid items-center px-5 pb-10 motion-reduce:static motion-reduce:hidden max-lg:top-[42svh] md:px-12 lg:inset-y-0 lg:right-auto lg:w-[62%] lg:pt-16">
              {texts.map((text) => (
                <p key={text} data-text className="col-start-1 row-start-1 text-lead font-semibold text-shadow-[0_2px_24px_rgb(18_4_16/0.95)] motion-safe:invisible max-md:text-[1.0625rem] max-md:leading-normal max-md:[@media(max-height:46rem)]:text-[0.9375rem] md:text-[clamp(1.25rem,1.9vw,2.125rem)] md:leading-snug">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[78ch] px-5 pt-4 pb-20 text-lead md:px-12 lg:pb-28">
        {/* Without motion the texts of the opening stand here. */}
        {texts.map((text) => (
          <p key={text} aria-hidden className="mb-5 hidden motion-reduce:block">
            {text}
          </p>
        ))}
        {inside.texts.map((text, index) => (
          <p key={text} className={index ? 'mt-5' : ''}>
            <Rich text={text} />
          </p>
        ))}
      </div>
    </section>
  );
}
