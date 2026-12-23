'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, Fragment, useEffect, useRef } from 'react';
import { Rich } from '@/site/ui/Rich';
import { type SwapState, SwapText, useSwap } from '@/site/ui/SwapText';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Chip } from '../parts/Chip';
import { stateOf } from '../parts/StepText';
import { useSteps } from '../parts/useProgress';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

function Text({ text, state }: { text: string; state: SwapState }) {
  const root = useRef<HTMLElement>(null);
  useSwap(root, state);
  return (
    <article ref={root} data-swap="wait" className="motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:visible! motion-reduce:py-2">
      <p>{text.includes('](') ? <Rich text={text} /> : <SwapText by="line" text={text} start={0.15} />}</p>
    </article>
  );
}

/** The whole headline in the middle of the screen, with small photos between its words. Below it one text at a time; a chip rolls along and shows how far you are. */
export function Lead({ title, texts, photos }: Of<'lead'>) {
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { active } = useSteps(root, texts.length);

  let lime = false;
  const words = title.split(' ').map((part) => {
    if (part.startsWith('*')) lime = true;
    const word = { text: part.replaceAll('*', ''), lime };
    if (part.endsWith('*')) lime = false;
    return word;
  });
  /** Photos stand at even distances. */
  const places = photos.map((_, index) => Math.round(((index + 1) * words.length) / (photos.length + 1)));

  // The words rise the first time the headline can be seen.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const parts = heading.current!.querySelectorAll('[data-part]');
    const rise = gsap.from(parts, { yPercent: 115, rotation: 7, duration: 0.8, stagger: 0.05, ease: 'power3.out', paused: true });
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && rise.play(), { threshold: 0.2 });
    watch.observe(heading.current!);
    return () => {
      watch.disconnect();
      rise.revert();
    };
  }, []);

  useSectionMotion(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const [rail, chip, trace] = ['rail', 'chip', 'trace'].map((name) => root.current!.querySelector<HTMLElement>(`[data-${name}]`)!);
        const way = () => rail.offsetWidth - chip.offsetWidth;
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } })
          .to(chip, { x: way, rotation: () => (way() / (Math.PI * chip.offsetWidth)) * 360 }, 0)
          .fromTo(trace, { scaleX: 0 }, { scaleX: 1 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} style={{ '--steps': texts.length } as CSSProperties} className="bg-ink text-white motion-safe:h-[calc(100svh+var(--steps)*50svh)]">
      <div className="flex min-h-svh flex-col items-center justify-center gap-5 overflow-clip bg-[radial-gradient(55%_50%_at_50%_100%,#14604a,transparent)] px-5 pt-20 pb-8 motion-safe:sticky motion-safe:top-0 md:gap-8 md:px-12 lg:gap-[4.5svh] lg:pt-24 short:gap-[3svh] short:pt-21 max-md:[@media(max-height:46rem)]:gap-3">
        <h2 ref={heading} className="max-w-[88rem] text-center font-display text-[min(12.4vw,7.6svh)] leading-[1.14] max-md:[@media(max-height:46rem)]:text-[min(10vw,2.1rem)] uppercase md:text-[min(8.6vw,13svh)] lg:text-[min(6.4vw,13.5svh)] 2xl:max-w-[86vw]">
          {words.map((word, index) => (
            <Fragment key={index}>
              {places.includes(index) && (
                <span className="mr-[0.22em] inline-block overflow-clip align-bottom max-md:[@media(max-height:46rem)]:hidden">
                  <span data-part className="mt-[0.17em] mb-[0.14em] block h-[0.83em] w-[1.45em] overflow-hidden rounded-[0.18em]">
                    <img src={photos[places.indexOf(index)]} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                  </span>
                </span>
              )}
              <span className="inline-block overflow-clip align-bottom">
                <span data-part className={`inline-block ${word.lime ? 'text-lime' : ''}`}>
                  {word.text}
                </span>
              </span>{' '}
            </Fragment>
          ))}
        </h2>
        <div data-rail aria-hidden className="relative w-full max-w-[66rem] border-b-2 border-white/20 motion-reduce:hidden 2xl:max-w-[78rem]">
          <div data-chip className="size-10 md:size-14 lg:size-[min(4.5rem,8.5svh)]">
            <Chip className="size-full" />
          </div>
          <i data-trace className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-lime" />
        </div>
        <div className="grid w-full max-w-[66rem] text-[min(1.125rem,2.35svh)] leading-[1.55] max-lg:min-[25rem]:text-[min(1.125rem,2.2svh)] max-md:[@media(max-height:46rem)]:text-sm max-md:[@media(max-height:46rem)]:leading-[1.42] md:text-xl lg:text-[min(1.6rem,3.3svh)] lg:leading-[1.5] 2xl:max-w-[78rem]">
          {texts.map((text, index) => (
            <Text key={text} text={text} state={stateOf(index, active)} />
          ))}
        </div>
      </div>
    </section>
  );
}
