'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import { Rich } from '@/site/ui/Rich';
import { useSectionMotion } from '@/site/ui/useSectionMotion';
import { Silk } from '../parts/Silk';
import type { Of } from '../types';

gsap.registerPlugin(ScrollTrigger);

const holes = [12, 37, 62, 87];

/** The two halves of a corset. The laces between them get shorter until the halves meet. */
function Laces({ title, texts, action }: Omit<Of<'banner'>, 'look'>) {
  const eyelets = (edge: string) =>
    holes.map((place) => (
      <span key={place} aria-hidden className={`absolute size-5 rounded-full bg-plum shadow-[0_0_0_4px_#e9b9a5,0_2px_6px_4px_rgb(0_0_0/0.35)] lg:size-6 ${edge}`} style={{ '--at': `${place}%` } as React.CSSProperties} />
    ));
  const half = 'relative flex flex-1 flex-col justify-center bg-[linear-gradient(110deg,#c71f61,var(--color-rose)_40%,#e23a7d_70%,#c71f61)]';
  return (
    <section className="overflow-clip bg-blush py-12 text-ink lg:py-20">
      <div data-stage className="relative flex flex-col gap-14 lg:min-h-[27rem] lg:flex-row lg:gap-[7vw]">
        <div data-left className={`${half} px-5 pt-10 pb-14 md:px-12 lg:py-14 lg:pr-20`}>
          <RevealHeadline size="heading" accent="text-white" lines={[title]} className="lg:text-[clamp(2.75rem,4.3vw,5.5rem)]" />
          {eyelets('bottom-4 left-(--at) -translate-x-1/2 lg:top-(--at) lg:right-5 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2')}
        </div>
        <div data-right className={`${half} px-5 pt-14 pb-10 md:px-12 lg:py-14 lg:pl-20`}>
          {texts.map((text) => (
            <p key={text} className="mb-4 max-w-[46ch] text-lead font-semibold">
              <Rich text={text} />
            </p>
          ))}
          <Button href={action.href} tone="ink" className="mt-3 self-start">
            {action.label}
          </Button>
          {eyelets('top-4 left-(--at) -translate-x-1/2 lg:top-(--at) lg:left-5 lg:translate-x-0 lg:-translate-y-1/2')}
        </div>
        {/* The crossed laces, once for each direction. They are as long as the gap between the holes. */}
        {['vertical', 'horizontal'].map((way) => (
          <svg
            key={way}
            data-laces
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute text-white drop-shadow-[0_3px_2px_rgb(0_0_0/0.3)] ${way === 'vertical' ? 'inset-y-0 left-1/2 h-full w-[calc(7vw+4rem)] -translate-x-1/2 max-lg:hidden' : 'inset-x-0 w-full lg:hidden'}`}
          >
            {holes.slice(1).flatMap((to, index) => {
              const from = holes[index];
              const lines = [[0, from, 100, to], [100, from, 0, to]];
              return lines.map(([a, b, c, d], cross) => {
                const [x1, y1, x2, y2] = way === 'vertical' ? [a, b, c, d] : [b, a, d, c];
                return <line key={`${index}-${cross}`} {...{ x1, y1, x2, y2 }} stroke="currentColor" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />;
              });
            })}
          </svg>
        ))}
      </div>
    </section>
  );
}

const colors = { rose: 'bg-[#ff6da5]', lime: 'bg-lime', blush: 'bg-[#ffc4d5]' };

/** One object that lies on the color. Its photo has a white background, which `multiply` turns into the color. */
function Thing({ title, texts, action, image, tone = 'rose' }: Omit<Of<'banner'>, 'look'>) {
  return (
    <section className="bg-ink px-3 py-8 md:px-12 lg:py-14">
      <div data-stage className={`relative isolate flex flex-col overflow-hidden rounded-3xl text-ink lg:min-h-[29rem] lg:justify-center 2xl:min-h-[34rem] ${colors[tone]}`}>
        <img data-thing src={image} alt="" width={1200} height={900} loading="lazy" decoding="async" className="order-last -z-10 -mt-4 w-full mix-blend-multiply [mask-image:linear-gradient(transparent,#000_18%)] lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:h-[112%] lg:w-[56%] lg:-translate-y-1/2 lg:object-cover lg:[mask-image:linear-gradient(90deg,transparent,#000_28%)]" />
        <div className="p-6 md:p-12 lg:w-[62%]">
          <RevealHeadline size="title" accent="text-white" lines={[title]} className="text-balance max-md:text-[clamp(2.4rem,10.8vw,4rem)] lg:text-[clamp(2.75rem,4.7vw,6rem)]" />
          {texts.map((text) => (
            <p key={text} className="mt-5 max-w-[46ch] text-lead font-semibold [&_a]:decoration-ink [&_a:hover]:text-inherit">
              <Rich text={text} />
            </p>
          ))}
          <Button href={action.href} tone="ink" className="mt-7">
            {action.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

/** Call to action in one color with one thing: the lady with the pearls, moving silk, or laces that are pulled tight. */
export function Banner({ look, title, texts, action, image, tone }: Of<'banner'>) {
  const root = useRef<HTMLDivElement>(null);

  useSectionMotion(
    () => {
      gsap.matchMedia().add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' }, ({ conditions }) => {
        const { motion, wide } = conditions as { motion: boolean; wide: boolean };
        const stage = root.current!.querySelector('[data-stage]') as HTMLElement;
        const laces = gsap.utils.toArray<SVGElement>('[data-laces]', root.current);
        if (look === 'laces' && !wide) {
          // On phones the halves stand below each other, so the laces lie between them.
          const [upper, lower] = ['[data-left]', '[data-right]'].map((name) => root.current!.querySelector<HTMLElement>(name)!);
          gsap.set(laces[1], { top: upper.offsetHeight - 26, height: lower.offsetTop - upper.offsetHeight + 52 });
        }
        if (!motion) return;
        const scrollTrigger = { trigger: stage, start: 'top 92%', end: wide ? 'top 25%' : 'top 15%', scrub: 0.5 };
        if (look === 'lady') gsap.from('[data-lady]', { yPercent: 22, xPercent: 6, ease: 'none', scrollTrigger });
        if (look === 'thing') gsap.from('[data-thing]', { rotation: 7, xPercent: 14, ease: 'none', scrollTrigger });
        if (look === 'silk') gsap.from(stage, { clipPath: 'inset(18% 14% 18% 14% round 3rem)', ease: 'none', scrollTrigger });
        if (look === 'laces') {
          const pull = wide ? innerWidth * 0.13 : 60;
          const gap = wide ? innerWidth * 0.07 + 64 : 108;
          const way = wide ? 'x' : 'y';
          gsap
            .timeline({ defaults: { ease: 'none' }, scrollTrigger })
            .from('[data-left]', { [way]: -pull }, 0)
            .from('[data-right]', { [way]: pull }, 0)
            .from(laces, { [wide ? 'scaleX' : 'scaleY']: (gap + 2 * pull) / gap }, 0);
        }
      });
    },
    { scope: root },
  );

  if (look === 'laces')
    return (
      <div ref={root}>
        <Laces title={title} texts={texts} action={action} />
      </div>
    );

  if (look === 'thing')
    return (
      <div ref={root}>
        <Thing title={title} texts={texts} action={action} image={image} tone={tone} />
      </div>
    );

  const lady = look === 'lady';
  return (
    <div ref={root}>
      <section className={`px-3 py-8 md:px-12 lg:py-14 ${lady ? 'bg-plum' : 'bg-ink'}`}>
        <div data-stage className={`relative isolate overflow-hidden rounded-3xl p-6 text-ink md:p-12 lg:flex lg:min-h-[29rem] lg:flex-col lg:justify-center 2xl:min-h-[34rem] ${lady ? 'bg-[radial-gradient(circle_at_72%_40%,#ff86b3,var(--color-rose)_45%)] pb-[17rem] sm:pb-[22rem] md:pb-[23rem] lg:pr-[48%] lg:pb-12' : 'bg-lime py-16 lg:pr-[30%]'}`}>
          <RevealHeadline size="title" accent="text-white" lines={[title]} className="lg:text-[clamp(3rem,5vw,6.5rem)]" />
          {texts.map((text) => (
            <p key={text} className="mt-5 max-w-[50ch] text-lead font-semibold [&_a]:decoration-ink [&_a:hover]:text-inherit">
              <Rich text={text} />
            </p>
          ))}
          <Button href={action.href} tone="ink" className="mt-7 self-start">
            {action.label}
          </Button>
          {lady ? (
            <img data-lady src="/assets/images/adult/pearl-lady.avif" alt="" width={1200} height={900} loading="lazy" decoding="async" className="pointer-events-none absolute right-[-14%] bottom-0 -z-10 h-[17rem] w-auto [mask-image:linear-gradient(90deg,transparent_3%,#000_30%)] max-w-none sm:h-[23rem] lg:right-[-2%] lg:h-full" />
          ) : (
            <Silk tone="lime" className="-z-10" />
          )}
        </div>
      </section>
    </div>
  );
}
